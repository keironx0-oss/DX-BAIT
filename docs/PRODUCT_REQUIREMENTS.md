# DX-BAIT 3.0 — Product Requirements

**Target platform:** Baofeng UV-32  
**Project identity:** DX-BAIT 3.0  
**Current project phase:** Browser simulator and hardware-independent application logic  
**Specification recorded:** 2026-12-23  
**Status key:** Implemented means present in the browser/host code; it does not imply hardware compatibility.

This document records the requested product direction and the current implementation status. It does not claim that any feature works on a physical UV-32.

## 1. Visual identity

- **Primary theme:** Black × Blue.
- **Typography:** Readable system typography with clear small-screen readability.
- **Menu icons:** Original, clean-room interface symbols; no proprietary firmware artwork.
- **Startup screen:** Three configurable image slots previewed locally in the browser session.
- **Consistency:** Screen, menu, status indicators, games and settings share the same visual language.

## 2. Built-in games

Include exactly these five game entries:

1. Pac-Man — original sample maze-chase implementation.
2. Tetris — falling-block puzzle implementation.
3. Snake — grid-based collection game.
4. Flappy Bird — obstacle-flight implementation.
5. Breakout — paddle-and-block implementation.

All five now have playable local browser modules with keyboard/on-screen controls and a return-to-games action. Artwork and game logic are original, simple geometric implementations. No external game assets, audio, network access or radio APIs are used. This does not mean the games have been ported to or tested on a UV-32.

## 3. Spectrum and waterfall

- Remastered dual-view spectrum analyzer with a frequency-domain trace and a separate scrolling waterfall spectrogram.
- Synthetic multi-peak signal with grid, dB scale, center/span readouts, peak frequency/level metrics and optional peak-hold overlay.
- Wide / mid / narrow span, four palettes, adjustable waterfall history, pause/resume, clear-history and reset-peak controls.
- Responsive canvas sizing for desktop and mobile browsers.
- All trace/history values are synthetic, not live receiver measurements; the analyzer does not access a receiver or radio hardware.

## 4. Time and date

- Clock display uses UTC+8.
- Date reference: **12/23/2026** (23 December 2026).
- The displayed live clock derives from the browser/device clock in UTC+8.

## 5. APRS and Sky View

- APRS and Sky View remain visible together on one combined screen.
- The APRS mock rotates through a small local set of clearly fictional sample packets, with pause/resume controls.
- Sky View shows decorative synthetic markers and orbit guides; no satellite ephemeris is loaded.
- No real location is collected, no network feed is queried, and no APRS report is sent.

## 6. CW / Morse

- Local text-to-Morse reference preview and visual timing message.
- No audio output, radio keying or on-air transmission.

## 7. GPS and Bluetooth

- GPS/Bluetooth concepts remain mock status interfaces only.
- No location collection, device discovery or Bluetooth pairing occurs.

## 8. Menu and navigation

- Home, Spectrum, APRS + Sky, CW/Morse, Games, Settings and Device Status sections.
- On-screen and keyboard navigation for the browser simulator.
- The C core models pages, power, active line, volume, squelch, brightness, startup slot and selected game, without hardware calls.

## 8.1 Front-panel interface refresh

- A custom inline SVG depicts a Baofeng UV-32-inspired handheld radio and identifies the artwork as an illustrative concept, not a verified physical control layout.
- The home screen pairs the device illustration with a remastered navigation cluster, radio shortcut keys, a 12-key numeric keypad, quick volume/squelch/tune controls, and Settings / Status / Spectrum links.
- On-screen digits append to a local number-entry preview; Clear resets it; Enter confirms the preview; * cycles the selected A/B/C line; # displays the scan preview.
- The visual refresh uses original SVG and CSS, keeps the black × blue theme, and does not add hardware or browser-device permissions.

## 9. Development order and status

| Work item | Current status |
|---|---|
| Black × Blue simulator shell and primary navigation | Implemented in browser |
| UTC+8 clock and date display | Implemented in browser |
| Three startup image preview slots | Implemented in browser; session-only |
| Five requested playable games | Implemented in browser; host acceptance checks added |
| Spectrum/waterfall | Remastered synthetic panorama analyzer and scrolling spectrogram |
| APRS + Sky View | Combined fictional-data simulation |
| CW/Morse | Local text preview only |
| Independent C application state | Implemented; host tests added |
| Physical UV-32 compatibility | Not verified |
| Hardware drivers / flash image | Not implemented |

## 10. Implementation and verification boundaries

Keep these categories separate:

- **Implemented in browser:** feature exists in the web simulator.
- **Simulated:** uses generated/fake values instead of a physical receiver, GPS or modem.
- **Host-tested:** compiled/tested on a desktop/CI runner.
- **Hardware-tested:** verified on an identified UV-32 revision using documented test evidence.

The website, JavaScript and portable C core are not a firmware image. A physical target requires verified exact model/revision, processor, display/controller, memory map, pinout, USB/update protocol, bootloader and recovery path before any device-specific build or deployment can be considered.

## 11. Acceptance checklist

- [x] Black × Blue simulator shell and navigation.
- [x] UTC+8 clock and date reference.
- [x] Three local startup image slots.
- [x] Exactly five playable browser game modules.
- [x] Remastered synthetic spectrum trace and scrolling waterfall visualizer.
- [x] Combined APRS + Sky View mock with local synthetic packet rotation, pause/resume and decorative sky markers.
- [x] Local CW/Morse preview.
- [x] C application-state logic and host tests.
- [x] CI checks for C build, JS syntax, game entries and documentation.
- [ ] Hardware compatibility verified for an exact UV-32 revision.
- [ ] Hardware drivers and a target-specific build verified.
- [ ] Recovery process independently confirmed before any deployment.

DX-BAIT is not affiliated with Baofeng or WaveX.
