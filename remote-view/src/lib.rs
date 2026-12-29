//! The remote viewer's drawing: each frame the computer sends (FabricUI's remote frame bytes) decoded and drawn on a
//! canvas with FabricUI's own renderer, on WebGPU where the browser has it and WebGL 2 elsewhere. `viewer.js` does
//! the rest: the connection, and the browser's input.

use fabric_ui::remote::{FrameDecoder, FrameState};
use fabric_ui::{CursorIcon, UiRenderer};
use wasm_bindgen::prelude::*;
use web_sys::HtmlCanvasElement;

/// The CSS cursor for the UI's.
pub fn css_cursor(cursor: CursorIcon) -> &'static str {
    match cursor {
        CursorIcon::Default => "default",
        CursorIcon::PointingHand => "pointer",
        CursorIcon::Text => "text",
        CursorIcon::ResizeHorizontal => "ew-resize",
        CursorIcon::ResizeVertical => "ns-resize",
        CursorIcon::ResizeNwSe => "nwse-resize",
        CursorIcon::ResizeNeSw => "nesw-resize",
        CursorIcon::Grab => "grab",
        CursorIcon::Grabbing => "grabbing",
    }
}

/// What a frame said besides its drawing, as `viewer.js` reads it.
fn state_object(state: &FrameState) -> Result<JsValue, JsValue> {
    let o = js_sys::Object::new();
    let set = |k: &str, v: JsValue| js_sys::Reflect::set(&o, &JsValue::from_str(k), &v).map(|_| ());
    set("cursor", css_cursor(state.cursor).into())?;
    set("keyboard", state.wants_keyboard.into())?;
    set("width", state.size[0].into())?;
    set("height", state.size[1].into())?;
    match state.ime {
        Some(r) => set("ime", js_sys::Array::of4(&r.min.x.into(), &r.min.y.into(), &r.max.x.into(), &r.max.y.into()).into())?,
        None => set("ime", JsValue::NULL)?,
    }
    set("openUrl", state.open_url.clone().map_or(JsValue::NULL, JsValue::from))?;
    set("copiedText", state.copied_text.clone().map_or(JsValue::NULL, JsValue::from))?;
    Ok(o.into())
}

/// The web page as a display, which a canvas's surface belongs to.
#[derive(Debug)]
struct WebDisplay;

impl raw_window_handle::HasDisplayHandle for WebDisplay {
    fn display_handle(&self) -> Result<raw_window_handle::DisplayHandle<'_>, raw_window_handle::HandleError> {
        Ok(raw_window_handle::DisplayHandle::web())
    }
}

/// A canvas the computer's screen is drawn on.
#[wasm_bindgen]
pub struct Viewer {
    _instance: wgpu::Instance,
    surface: wgpu::Surface<'static>,
    device: wgpu::Device,
    queue: wgpu::Queue,
    config: wgpu::SurfaceConfiguration,
    view_format: wgpu::TextureFormat,
    renderer: UiRenderer,
    decoder: FrameDecoder,
    backend: String,
    /// The frame drawn last was prepared at these pixels per point.
    ppp: f32,
}

/// The version of the frames' bytes this viewer reads (FabricUI's `remote::VERSION`), which a computer's screen must
/// send: `remote_screen_open` says the version it sends, and the page checks the two match before showing anything.
#[wasm_bindgen(js_name = frameVersion)]
pub fn frame_version() -> u8 {
    fabric_ui::remote::VERSION
}

fn js_error(what: &str, err: impl std::fmt::Display) -> JsValue {
    JsValue::from_str(&format!("{what}: {err}"))
}

/// What `get` gives, asked once more after `set_up` when it gives nothing: the computer sends a frame once, so one not
/// drawn would leave the screen as it was until something else changed.
fn got_or_again<T>(get: impl Fn() -> Option<T>, set_up: impl FnOnce()) -> Option<T> {
    get().or_else(|| {
        set_up();
        get()
    })
}

#[wasm_bindgen]
impl Viewer {
    /// A viewer drawing on `canvas`, whose size in pixels is its `width` and `height`.
    pub async fn create(canvas: HtmlCanvasElement) -> Result<Viewer, JsValue> {
        let (width, height) = (canvas.width().max(1), canvas.height().max(1));
        let instance = wgpu::util::new_instance_with_webgpu_detection(wgpu::InstanceDescriptor {
            backends: wgpu::Backends::BROWSER_WEBGPU | wgpu::Backends::GL,
            ..wgpu::InstanceDescriptor::new_with_display_handle(Box::new(WebDisplay))
        })
        .await;
        let surface = instance.create_surface(wgpu::SurfaceTarget::Canvas(canvas)).map_err(|e| js_error("No surface to draw on", e))?;
        let adapter = instance
            .request_adapter(&wgpu::RequestAdapterOptions { compatible_surface: Some(&surface), ..Default::default() })
            .await
            .map_err(|e| js_error("This browser can't draw with WebGPU or WebGL 2", e))?;
        let (device, queue) = adapter
            .request_device(&wgpu::DeviceDescriptor {
                label: Some("Task Proxy remote viewer"),
                required_limits: wgpu::Limits::downlevel_webgl2_defaults().using_resolution(adapter.limits()),
                ..Default::default()
            })
            .await
            .map_err(|e| js_error("No device to draw with", e))?;
        let caps = surface.get_capabilities(&adapter);
        let format = caps.formats.first().copied().ok_or_else(|| JsValue::from_str("The canvas takes no format."))?;
        // FabricUI draws into sRGB: the canvas's own format, viewed as sRGB
        let view_format = format.add_srgb_suffix();
        let config = wgpu::SurfaceConfiguration {
            usage: wgpu::TextureUsages::RENDER_ATTACHMENT,
            format,
            color_space: wgpu::SurfaceColorSpace::Auto,
            width,
            height,
            present_mode: wgpu::PresentMode::Fifo,
            alpha_mode: caps.alpha_modes.first().copied().unwrap_or(wgpu::CompositeAlphaMode::Auto),
            view_formats: if view_format != format { vec![view_format] } else { Vec::new() },
            desired_maximum_frame_latency: 2,
        };
        surface.configure(&device, &config);
        let renderer = UiRenderer::new(&device, view_format);
        let backend = format!("{:?}", adapter.get_info().backend);
        Ok(Viewer { _instance: instance, surface, device, queue, config, view_format, renderer, decoder: FrameDecoder::new(), backend, ppp: 1.0 })
    }

    /// What it draws with: `BrowserWebGpu` or `Gl`.
    pub fn backend(&self) -> String {
        self.backend.clone()
    }

    /// The canvas is now `width` by `height` pixels: the last frame drawn again at that size.
    pub fn resize(&mut self, width: u32, height: u32) {
        let (width, height) = (width.max(1), height.max(1));
        if (width, height) == (self.config.width, self.config.height) {
            return;
        }
        self.config.width = width;
        self.config.height = height;
        self.surface.configure(&self.device, &self.config);
        self.render();
    }

    /// Draws the computer's next frame (its bytes), and returns what else it said: `{cursor, keyboard, width,
    /// height, ime, openUrl, copiedText}`.
    pub fn frame(&mut self, bytes: &[u8]) -> Result<JsValue, JsValue> {
        let size = [self.config.width, self.config.height];
        let decoded = self.decoder.decode(bytes).map_err(|e| js_error("A frame couldn't be read", e))?;
        self.ppp = decoded.state.pixels_per_point;
        self.renderer.prepare_with_updates(&self.device, &self.queue, &decoded.atlas_updates, decoded.output, size, self.ppp);
        let state = state_object(&decoded.state)?;
        self.render();
        Ok(state)
    }

    fn render(&mut self) {
        let texture = || match self.surface.get_current_texture() {
            wgpu::CurrentSurfaceTexture::Success(frame) | wgpu::CurrentSurfaceTexture::Suboptimal(frame) => Some(frame),
            _ => None,
        };
        let Some(frame) = got_or_again(texture, || self.surface.configure(&self.device, &self.config)) else { return };
        let view = frame.texture.create_view(&wgpu::TextureViewDescriptor { format: Some(self.view_format), ..Default::default() });
        let mut encoder = self.device.create_command_encoder(&wgpu::CommandEncoderDescriptor { label: Some("frame") });
        {
            let mut pass = encoder.begin_render_pass(&wgpu::RenderPassDescriptor {
                label: Some("remote screen"),
                color_attachments: &[Some(wgpu::RenderPassColorAttachment {
                    view: &view,
                    depth_slice: None,
                    resolve_target: None,
                    ops: wgpu::Operations { load: wgpu::LoadOp::Clear(wgpu::Color::BLACK), store: wgpu::StoreOp::Store },
                })],
                ..Default::default()
            });
            self.renderer.paint(&mut pass, [self.config.width, self.config.height]);
        }
        self.queue.submit([encoder.finish()]);
        self.queue.present(frame);
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn a_canvas_not_ready_is_set_up_and_drawn_on() {
        let ready = std::cell::Cell::new(false);
        assert_eq!(got_or_again(|| ready.get().then_some(1), || ready.set(true)), Some(1));
        assert_eq!(got_or_again(|| Some(2), || panic!("ready already")), Some(2));
        assert_eq!(got_or_again(|| None::<u8>, || {}), None);
    }

    #[test]
    fn each_cursor_is_a_css_one() {
        assert_eq!(css_cursor(CursorIcon::PointingHand), "pointer");
        assert_eq!(css_cursor(CursorIcon::Text), "text");
        assert_eq!(css_cursor(CursorIcon::Grabbing), "grabbing");
    }
}
