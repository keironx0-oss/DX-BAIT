# DX-BAIT 3.0 — Virtual Radio Lab

A browser-only, button-operated radio interface simulator for exploring the DX-BAIT visual design without owning or connecting a radio.

## Try it now

Open the GitHub Pages site after Pages is enabled, or open `index.html` directly in a desktop browser. No installation, backend, USB connection, or radio is required.

### Controls

- Click the on-screen controls or use your keyboard.
- `M`: open menu; `Enter`: select; `Esc`: back.
- Arrow keys: navigate; `1`, `2`, `3`: select display lines A, B, C.
- `+` / `-`: adjust the selected line's fictional sample value.
- `P`: toggle simulator power; `V`: switch VFO/Memory preview; `Tab`: cycle lines.
- Use the numeric keypad to preview button input. Reset Demo restores the initial state.

## What this is — and is not

This is a front-panel interaction prototype. It simulates button presses, display selection, menu navigation, volume/squelch indicators, and sample values entirely in the browser. It does **not** communicate with a physical radio, access a USB/serial port, generate RF, or implement radio transmission/reception.

The frequency-like numbers are fictional UI sample values only. They are not operating recommendations.

## Product requirements

The requested feature roadmap and acceptance checklist are maintained in [`docs/PRODUCT_REQUIREMENTS.md`](docs/PRODUCT_REQUIREMENTS.md). This document distinguishes browser simulations from hardware functionality.

## Project status

| Component | Status |
|---|---|
| Browser front-panel simulator | Implemented |
| Clickable keypad and navigation buttons | Implemented |
| Keyboard shortcuts | Implemented |
| A/B/C screen line selection | Simulated |
| Menu, VFO/Memory, volume and squelch previews | Simulated |
| Hardware drivers / LCD / keypad integration | Not implemented |
| Radio protocol or RF functions | Not implemented |
| Flashable firmware | Not included |

## Run locally

Download or clone this repository and open `index.html`. It is a static site; no build step is required.

## GitHub Pages

In the repository, open **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/(root)**, then save. GitHub will provide the published URL when deployment completes.

## Safety and project boundary

DX-BAIT is an independent interface prototype and is not affiliated with Baofeng or the WaveX project. Do not treat this browser demo as firmware, and do not flash it to a device.
