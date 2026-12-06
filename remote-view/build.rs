//! The release build strips everything but the `target_features` section, which wasm-bindgen reads to know which
//! WebAssembly features the code uses (a plain strip takes it too).

fn main() {
    if std::env::var("CARGO_CFG_TARGET_ARCH").as_deref() == Ok("wasm32") {
        println!("cargo:rustc-link-arg=--keep-section=target_features");
    }
}
