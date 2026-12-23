# UV-32 hardware compatibility investigation

**Status: NOT VERIFIED — the browser app and C core are not a UV-32 firmware build.**

This is an evidence checklist, not a flashing guide. Public product documentation helps identify what can be checked without opening the radio, but it does not disclose enough hardware detail to compile a compatible firmware image.

## Verified from public documentation

- Baofeng's UV-32 product page lists a **2.0-inch screen**, USB-C charging, 1,000 channels, and app-based programming. Its product comparison indicates CHIRP support. These are product-level features, not a controller/MCU specification: https://www.baofengradio.com/products/uv-32
- The Baofeng UV-32 user manual says it applies to UV-32 and AR-32 series. It documents a normal-menu **Radio Info** page that displays Radio ID, firmware version, and hardware version. Record those values exactly as shown, without entering any undocumented modes: https://baofeng.s3.amazonaws.com/Baofeng_UV-32_User_Manual_20250210.pdf
- The same manual describes Bluetooth frequency read/write through the Baofeng app. That documents a channel-programming feature; it does **not** provide a public BLE protocol, a firmware-update format, a bootloader specification, or permission to replace device firmware.
- The manual warns that modifications not expressly authorized by Baofeng may void the user's authority to operate the device. Any hardware modification requires a separate manufacturer-supported engineering and regulatory review.

## What public documentation does not establish

| Item | What is still missing | Status |
|---|---|---|
| Exact device / regional variant | Exact label/SKU and physical hardware revision | Unverified on the user's unit |
| MCU / SoC | Chip identity, architecture, clock and datasheet | Unknown |
| Flash / RAM | Memory map, capacity, boot layout and protected regions | Unknown |
| Display | 2.0-inch diagonal is listed, but resolution, controller, bus, pixel format and pinout are not | Partially described; not implementation-ready |
| Keypad / GPIO | Electrical levels, matrix mapping, debounce and side-key map | Unknown |
| Audio | Codec/amplifier identity and safe interface documentation | Unknown |
| USB / programming cable | Radio-side protocol, bridge identity, update protocol and firmware format | Unknown |
| Bluetooth | Module identity, documented host protocol and update capability | Unknown |
| GPS | Module identity, interface, protocol and approved API | Unknown |
| RF subsystem | Control chipset, bus and manufacturer integration documentation | Out of scope for this application core |
| Bootloader / recovery | Manufacturer-documented update mechanism, recovery path and confirmed rollback | Unknown |

## Non-invasive evidence to collect next

1. Photograph the outside model/regulatory label and note the exact SKU/region shown.
2. In the radio's ordinary user menu, open **Radio Info** and record the radio ID, firmware version and hardware version. Do not enter special boot/recovery modes.
3. Record the exact external display appearance, visible menu labels and keypad layout.
4. Collect the official manual, the purchase SKU/region, and any manufacturer-supplied programming documentation.

A checklist form has been created in the DX-BAIT Cognito Forms workspace for these observations. It explicitly excludes disassembly, board probing, bootloader entry, RF transmission and flashing.

## Compatibility matrix

| Subsystem | Evidence needed | Current status |
|---|---|---|
| MCU / SoC | Marking + datasheet + exact board revision | Unknown |
| Flash / RAM | Datasheet + memory map | Unknown |
| LCD / display | Controller + bus + pinout + resolution | Unknown |
| Keypad / GPIO | Schematic or verified mapping | Unknown |
| Audio | Codec/amplifier documentation | Unknown |
| Battery / power | Circuit documentation and limits | Unknown |
| USB / serial | VID/PID, bridge and protocol evidence | Unknown |
| GPS / Bluetooth | Module identity and interface documents | Unknown / optional |
| RF subsystem | Manufacturer documentation and separate review | Out of scope for current app core |
| Bootloader / recovery | Verified update documentation and recovery evidence | Unknown |

## Go / no-go gates

- **Gate A — evidence:** exact model/region/firmware/hardware versions identified and revision-specific documents collected.
- **Gate B — architecture:** display/input abstractions designed independently from the application state core.
- **Gate C — host simulation:** host tests and mocked peripheral tests pass with no radio attached.
- **Gate D — engineering review:** manufacturer-authorized documentation, power/electrical limits and a documented recovery path reviewed by a qualified adult/technician.
- **Gate E — deployment decision:** a separate explicit review. Passing browser or host tests never authorizes device deployment.

Until every gate is satisfied, DX-BAIT remains a browser simulator plus hardware-independent application logic. Do not flash the website, JavaScript or host C test binary to the radio.
