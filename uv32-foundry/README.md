# UV32 FOUNDRY — Radio Lab (0.1.0)

UV32 FOUNDRY is an original, clean-room browser simulator and software architecture starter inspired by the general idea of a radio-independent core with replaceable hardware abstraction layers.

It is **not a flashable firmware image** and currently has no physical-radio drivers, programming protocol, transmitter/receiver control, bootloader access, Bluetooth pairing, device discovery, location collection, or radio update workflow.

## Open the simulator

Open `index.html` directly in a modern browser, or serve this folder as a static site. It has no backend and no package installation requirement. On GitHub Pages, the expected subpath is:

`https://<account>.github.io/DX-BAIT/uv32-foundry/`

The URL works only if GitHub Pages is enabled for the repository.

## Current modules

- **Overview:** project readiness and illustrative device concept.
- **Profile editor:** local browser-only sample records with JSON import/export.
- **Spectrum lab:** generated trace and waterfall visualizations. No receiver data is read.
- **Data lab:** fictional APRS-style cards and decorative sky markers. No network, position, or satellite feed is used.
- **Diagnostics:** evidence matrix and gated compatibility roadmap.

## Architecture direction

The future source layout is intended to separate:

1. `core/` — portable application state and business rules.
2. `hal/` — narrow interfaces for display, input, storage, audio and other peripherals.
3. `boards/` — revision-specific descriptors and implementations, only after official evidence exists.
4. `host/` — simulator, profile tools, validators and hardware-free tests.

No board target is defined yet. The exact UV-32 processor, memory map, display controller, pinout, device protocol, and recovery/update process remain unverified. A guessed PlatformIO board or generic microcontroller target would be misleading, so no embedded build environment is declared.

## RadioFoundry relationship

RadioFoundry's published compatibility list includes the Baofeng **DM-32UV**. That product is not interchangeable with the Baofeng **UV-32**. This project borrows only high-level architectural ideas; it does not copy RadioFoundry source code or claim compatibility with it.

## Validation

Run:

```sh
node --check app.js
python3 test_app.py
```

The checks validate the static simulator only. They do not establish physical device compatibility.

## Branding and safety

UV32 FOUNDRY is an independent, unofficial project and is not affiliated with Baofeng, RadioFoundry, or WaveX. All displayed radio-like data is illustrative. Do not use this project to update or flash a physical device.
