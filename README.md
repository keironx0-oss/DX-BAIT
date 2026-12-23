# DX-BAIT 3.0 — UV-32 Radio Lab (prototype 0.1.0)

DX-BAIT is a clean-room starter for a UV-32-inspired firmware project. It contains:

- A dark, original browser dashboard and interactive radio-screen simulator.
- A no-radio test bench with 13 model checks and downloadable text reports.
- A local settings lab, rounded spectrum mock-up, show/hide waterfall preview, and example A/B/C display slots.
- A small hardware-independent C core with native unit tests.
- An optional Clang ARM Cortex-M0 **compile-only** check that emits an object file, not a bootable image.

## Open the website

Open `website/index.html` in a modern desktop browser. Everything in the simulator is local sample data. It does not communicate with a radio. No backend or package installation is needed. The optional USB port-permission check is described in `website/README.md`; it sends no bytes.

## Run the checks

Requirements: Python 3, Node.js 18+ and a C compiler.

```sh
make test
```

Optional architecture compile check (requires Clang):

```sh
make arm-check
```

`make arm-check` only compiles the hardware-independent C core for the ARMv6-M/Cortex-M0 instruction target. It does not link a radio image.

## Current status

| Area | Status |
|---|---|
| Website simulator | Implemented as a local visual demo |
| A/B/C display slots | Simulated display state only |
| Spectrum and waterfall | Generated visual sample data only |
| Settings and theme controls | Browser-local demo settings |
| Browser self-tests | 13 model/DOM checks |
| C logic core | Implemented and host-tested |
| UV-32 hardware abstraction layer | Not implemented |
| LCD/keypad/radio/GPS/memory drivers | Not implemented |
| Firmware image / flashing | Not included |

APRS/Sky View and Morse are labelled as planned concepts in the simulator, not working features. Games are listed as launcher previews; actual game engines are not included in this first starter. The frequency counter, Clock, GPS and Zones are likewise UI previews, not hardware-connected applications.

## Hardware and licensing boundary

This repository is a fresh implementation of generic UI and portable application logic. It does not copy WaveX source code, fonts, icons, artwork or its flashing mechanism. Public hardware facts are referenced in `docs/HARDWARE_BASELINE.md`.

The original WaveX project is GPL-3.0 and has its own license and safety notes: https://github.com/uv32-wavex/wavex-uv32. DX-BAIT is not affiliated with or endorsed by Baofeng or the WaveX maintainers.

**Do not flash this project.** It is not a firmware image. The UV-32 public hardware notes warn that no factory firmware file is available to restore the original stock firmware. Any future hardware work must begin with the exact radio revision and a verified recovery plan.
