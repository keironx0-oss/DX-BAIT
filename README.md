# DX-BAIT 3.0 — Virtual Radio Lab

DX-BAIT is an independent Baofeng UV-32 interface research prototype. Current deliverables are a browser simulator and a hardware-independent C application-state core. **This repository does not contain flashable firmware and must not be flashed to a radio.**

## Current milestone
1. **Virtual interface:** black × blue UI, A/B/C display, UTC+8 clock, startup image slots, spectrum/waterfall demo, combined APRS + Sky View mock, CW/Morse preview, device-status mock and exactly five game entries.
2. **Application logic:** portable C state core in `include/dx_bait_app.h` and `src/dx_bait_app.c`; no hardware, RF, GPIO, GPS, Bluetooth or transmitter calls.
3. **Hardware compatibility:** evidence checklist in `docs/UV32_COMPATIBILITY.md`. Every physical subsystem remains unverified.
4. **Testing:** browser self-test in the Device Status page and host C tests using `make test`.

## Run the virtual interface
Open `index.html` in a modern browser or use the repository's GitHub Pages deployment. No install, backend, radio, USB connection or permissions are needed. All radio-like values and APRS/GPS/satellite data are fictional.

## Run the C application-core tests
Requires a C11 compiler and Make:
```sh
make test
```
The test binary is built locally in `build/`; it is not firmware.

## Feature status
| Area | Status |
|---|---|
| Browser UI shell and controls | Implemented as simulator |
| Spectrum / waterfall | Synthetic visual demo |
| APRS + Sky View | Combined fictional-data mock |
| CW / Morse | Local text conversion preview |
| Startup image slots | Local browser-session preview |
| Five requested game entries | Menu previews; playable modules planned |
| Hardware-independent C state logic | Implemented; host tests supplied |
| UV-32 hardware compatibility | Not verified |
| Hardware drivers / RF / flashing | Not implemented; out of scope |

## Safety and compatibility boundary
Do not connect this prototype to a transmitter or treat sample values as operating instructions. No RF transmission, receiver control, real GPS collection, Bluetooth pairing, or APRS reporting is implemented. Hardware integration requires exact UV-32 revision identification, trusted documentation, electrical review, a verified recovery path and separately approved test gates. See `docs/UV32_COMPATIBILITY.md`.

DX-BAIT is not affiliated with Baofeng or WaveX.