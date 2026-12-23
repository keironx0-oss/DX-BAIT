# DX-BAIT 3.0 — Product Requirements

**Target platform:** Baofeng UV-32  
**Project identity:** DX-BAIT 3.0  
**Current project phase:** Browser-based visual and interaction simulator  
**Specification recorded:** 2026-12-23  
**Status key:** Planned means requested, not implemented or hardware-tested.

This document records the requested product direction. It does not claim that these features are already implemented in the simulator or on a UV-32.

## 1. Visual identity

- **Primary theme:** Black × Blue.
- **Typography:** Elegant, legible font with clear small-screen readability.
- **Menu icons:** A coherent icon family inspired by the UV-32's original menu organization and information density. Draw original clean-room icons; do not copy proprietary artwork or firmware assets.
- **Startup screen:** Provide configurable custom startup-picture slots. The simulator should preview slot selection and image placement.
- **Consistency:** Screen, menu, status indicators, games, and settings should share the same visual language.

## 2. Built-in games

Include exactly these five game entries:

1. Pac-Man
2. Tetris
3. Snake
4. Flappy Bird
5. Breakout

Do not add extra games to this requested set. The simulator should eventually contain playable browser versions with clear controls and a return-to-menu action. A menu preview is not a completed game.

## 3. Spectrum and waterfall

- Spectrum analyzer screen with an advanced waterfall visualization.
- Waterfall should have adjustable visual scale, palette, persistence/history depth, and pause/resume controls in the simulator.
- Sample/demo data must be labelled as simulated. The browser demo must not imply that it is receiving live radio signals.

## 4. Time and date

- Clock display using UTC+8.
- Date display with the requested initial/reference date **12/23/2026** (23 December 2026).
- After the reference/default state, the live simulator clock should derive time from the browser/device clock in UTC+8 rather than freezing at the reference date.
- Make time/date presentation legible on the main screen and optionally in a dedicated clock page.

## 5. APRS and Sky View

- APRS and Sky View should be visible at the same time in a combined screen, not hidden behind mutually exclusive pages.
- Define clear areas for APRS status/data and the Sky View visualization.
- In the browser simulator, use fictional sample data and an explicit simulation label. Do not expose real coordinates or send location reports.
- Any future physical-device integration is a separate engineering and safety review item, not part of the browser simulator.

## 6. CW / Morse

- Provide a CW/Morse page with an elegant text interface.
- Simulator goals: Morse reference/training display, text-to-Morse preview, and a visual keying/timing practice panel.
- Keep this as a local simulation. No radio-keying or on-air transmission behavior is included in this project phase.

## 7. GPS and Bluetooth

- Include GPS and Bluetooth menu/status interfaces in the design.
- Simulator should clearly distinguish **mock status** from a real device connection.
- GPS sample location must be fictional; no actual location should be collected or published by the simulator.
- Bluetooth should be represented as a non-connecting UI preview until a separately reviewed hardware design exists.

## 8. Menu and navigation

- Preserve a familiar UV-32-style menu hierarchy and recognizable categories while using original DX-BAIT artwork.
- Provide consistent iconography, labels, selection highlight, back/confirm behavior, and button navigation.
- The no-radio browser simulator remains a first-class way to explore the interface using on-screen buttons and computer keyboard controls.

## 9. Development order

Suggested order for the browser prototype:

1. Establish the Black × Blue design system, elegant typography, startup slots, menu shell, and original icon set.
2. Add the UTC+8 clock and requested date reference.
3. Build the five requested games as separate playable simulator modules.
4. Build the spectrum + advanced sample waterfall visualization.
5. Build the combined APRS + Sky View mock screen using fictional data only.
6. Build the local CW/Morse training preview.
7. Add clearly labelled GPS and Bluetooth status mockups.
8. Expand browser self-tests and document which items are implemented, simulated, planned, or hardware-tested.

## 10. Implementation and verification boundaries

The current website is a browser simulator. It is not UV-32 firmware and does not establish that any screen or feature works on physical hardware.

Keep these status categories separate:

- **Implemented in browser:** verified to work in the website.
- **Simulated:** interactive visual preview using local/fake sample data.
- **Planned:** design or architecture not yet implemented.
- **Hardware-tested:** verified on an identified UV-32 revision with appropriate, documented test evidence.

Do not describe GPS, Bluetooth, APRS, Sky View, CW, spectrum/waterfall, or games as hardware-functional until that specific implementation has been independently verified. Do not treat this website or its files as a flashable image. Any later hardware-specific work needs accurate device documentation and a reviewed, appropriate test plan.

## 11. Acceptance checklist

- [ ] Black × Blue theme applied consistently.
- [ ] Elegant, readable typography selected.
- [ ] Original UV-32-inspired DX-BAIT menu icon set created.
- [ ] Custom startup-picture slots selectable in the simulator.
- [ ] Exactly five games listed: Pac-Man, Tetris, Snake, Flappy Bird, Breakout.
- [ ] Advanced spectrum/waterfall simulator built with clearly labelled sample data.
- [ ] UTC+8 clock displayed.
- [ ] Date reference begins at 12/23/2026; live clock does not stay frozen.
- [ ] APRS and Sky View visible together in one simulated page.
- [ ] CW/Morse local training preview built.
- [ ] GPS and Bluetooth mock status pages clearly labelled as simulations.
- [ ] All new screens navigable using on-screen buttons and keyboard.
- [ ] Browser self-tests cover navigation and the new UI states.
- [ ] Documentation accurately identifies simulated, planned, and hardware-tested features.
