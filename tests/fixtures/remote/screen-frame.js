// A remote screen's frame in FabricUI's remote frame format (fabric_ui::remote, version 1), as a computer sends it
// in base64: `size` points at 1 pixel per point and `quads` solid rectangles, with no text. For the test computer
// (desktop.js) and the viewer's tests, in the browser and in Node.

/** A frame's bytes in base64, with the cursor, keyboard and asks given. */
export function screenFrame({ size = [800, 600], quads = 2, cursor = 0, keyboard = false, openUrl = null, copiedText = null } = {}) {
    const parts = [];
    const u8 = v => parts.push(Uint8Array.of(v));
    const u32 = v => { const b = new Uint8Array(4); new DataView(b.buffer).setUint32(0, v, true); parts.push(b); };
    const f32 = v => { const b = new Uint8Array(4); new DataView(b.buffer).setFloat32(0, v, true); parts.push(b); };
    const text = t => { const b = new TextEncoder().encode(t); u32(b.length); parts.push(b); };
    parts.push(new TextEncoder().encode('FUIR'));
    u8(1);
    f32(size[0]); f32(size[1]); f32(1);
    u8((keyboard ? 1 : 0) | (openUrl ? 4 : 0) | (copiedText != null ? 8 : 0));
    u8(cursor);
    if (openUrl) text(openUrl);
    if (copiedText != null) text(copiedText);
    // All quads new: count, none kept at the start or end, then each (rect, uv, colour, radius, border, kind, pad)
    u32(quads); u32(0); u32(0);
    for (let i = 0; i < quads; i++) {
        for (const v of [10 + i * 50, 10, 50 + i * 50, 50, 0, 0, 0, 0, 0.2, 0.5, 0.9, 1]) f32(v);
        f32(4); f32(0); u32(0); u32(0);
    }
    // One draw command over them all, then no atlas updates and no images
    u32(1);
    for (const v of [0, 0, size[0], size[1]]) f32(v);
    u32(1); u32(0); u32(quads);
    u8(0);
    u32(0); u32(0);
    let binary = '';
    for (const part of parts) for (const byte of part) binary += String.fromCharCode(byte);
    return btoa(binary);
}
