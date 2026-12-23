# UV-32 hardware compatibility investigation
**Status: NOT VERIFIED — no device revision, board files, or trusted service documentation has yet been inspected.**

This document is a requirements checklist, not a claim of compatibility and not a flashing guide. DX-BAIT currently has no device driver, bootloader implementation, firmware image, RF control path, or confirmed hardware target.

## Evidence required before any device-specific implementation
1. Exact model designation, regional variant, hardware revision and PCB revision, recorded from the physical unit and trustworthy manufacturer documentation.
2. MCU identity, architecture, clock, memory map, flash/RAM sizes, peripherals and documented debug/programming interfaces.
3. LCD panel/controller identity, resolution, pixel format, bus type, pin mapping, reset/backlight behavior and timing requirements.
4. Keypad/button matrix, GPIO mapping, electrical levels, debounce behavior and side-key wiring.
5. Audio codec/amplifier path, speaker/microphone interfaces and safe audio test procedure.
6. Power/battery measurement circuitry and permitted voltage ranges.
7. GPS/Bluetooth module presence, exact part numbers, host interfaces and firmware/API documentation, if fitted.
8. RF transceiver/control chipset documentation and an approved, receive-only bench validation plan. No transmit implementation is authorized by this prototype.
9. Vendor firmware package format, signed/unsigned status, bootloader behavior, recovery procedure and verified rollback path. Do not assume stock recovery exists.
10. USB connector pinout, USB class, serial bridge identity, driver requirements and protocol documentation. Cable chipset identity alone does not prove radio protocol compatibility.

## Compatibility matrix
| Subsystem | Evidence needed | Current status |
|---|---|---|
| MCU / SoC | Marking + datasheet + board revision | Unknown |
| Flash / RAM | Datasheet + memory map | Unknown |
| LCD / display | Controller + bus + pinout | Unknown |
| Keypad / GPIO | Schematic or verified mapping | Unknown |
| Audio | Codec/amplifier documentation | Unknown |
| Battery / power | Circuit and limits | Unknown |
| USB / serial | VID/PID, bridge and protocol evidence | Unknown |
| GPS / Bluetooth | Module identity and interface docs | Unknown / optional |
| RF subsystem | Transceiver documentation | Out of scope for current app core |
| Bootloader / recovery | Verified vendor documentation and safe recovery evidence | Unknown |

## Go / no-go gates
- **Gate A — evidence:** all required hardware identities and revision-specific documentation collected.
- **Gate B — architecture:** display/input abstraction designed independently from the application state core.
- **Gate C — bench simulation:** host-side tests and mocked peripheral tests pass without a radio attached.
- **Gate D — isolated hardware validation:** only after review of exact device docs, power/electrical limits, recovery path and a safe test plan.
- **Gate E — deployment decision:** separate explicit review; no deployment follows automatically from passing browser or host tests.

Until all gates are satisfied, the project remains a browser simulator plus hardware-independent application logic. Never flash this repository or infer a firmware binary from the website.