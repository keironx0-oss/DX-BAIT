# DX-BAIT 3.0 — Virtual Radio Lab

DX-BAIT is an independent Baofeng UV-32 interface research prototype. The repository contains a browser simulator, five offline mini-games, a hardware-independent C application-state core, and a compatibility evidence checklist. **It does not contain flashable firmware and must not be flashed to a radio.**

## Current milestone
1. **Virtual interface:** black × blue UI, A/B/C display, UTC+8 clock, startup image slots, remastered dual-view spectrum analyzer and scrolling waterfall, interactive APRS + Sky View mock with synthetic packet rotation and animated fictional sky markers, CW/Morse preview and device-status mock.
2. **Arcade modules:** exactly five playable local browser games: Pac-Man-style maze chase, falling-block puzzle, Snake, Flappy Bird-style obstacle flight and Breakout-style paddle game. They use original geometric artwork and local browser logic only.
3. **Application logic:** portable C state core in `include/dx_bait_app.h` and `src/dx_bait_app.c`, covering UI pages, power state, line selection, volume/squelch/brightness, startup slot and selected game. No hardware, RF, GPIO, GPS, Bluetooth or transmitter calls.
4. **Hardware compatibility:** evidence checklist in `docs/UV32_COMPATIBILITY.md`. Every physical subsystem remains unverified.
5. **Testing:** browser self-test in the Device Status page, C host tests with `make test`, JavaScript syntax checks, Python acceptance tests, and Playwright desktop + mobile browser tests in GitHub Actions. The Playwright report is uploaded as a workflow artifact.

## Run the virtual interface
Open `index.html` in a modern browser or use the repository's GitHub Pages deployment. No backend, radio connection, USB access, location permission or network service is required for gameplay. All radio-like values and APRS/GPS/satellite data are fictional.

## Controls
Open **Games**, select one of the five entries, then use the on-screen directional/action buttons or the keyboard instructions shown above each game. Select **Back to games** to return to the game list.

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
| Five requested game entries | Implemented as offline browser mini-games |
| Spectrum / waterfall | Remastered synthetic panorama trace, peak hold, adjustable span/palette/history and scrolling spectrogram |
| APRS + Sky View | Combined fictional-data mock |
| CW / Morse | Local text conversion preview |
| Startup image slots | Local browser-session preview |
| Hardware-independent C state logic | Implemented; host tests supplied |
| UV-32 hardware compatibility | Not verified |
| Hardware drivers / RF / flashing | Not implemented; out of scope |

## Safety and compatibility boundary
The simulator does not communicate with a transmitter or receiver. No RF transmission, receiver control, real GPS collection, Bluetooth pairing, or APRS reporting is implemented. Hardware integration requires exact UV-32 revision identification, trusted documentation, electrical review, a verified recovery path and separately approved test gates. See `docs/UV32_COMPATIBILITY.md`.

DX-BAIT is not affiliated with Baofeng or WaveX.
