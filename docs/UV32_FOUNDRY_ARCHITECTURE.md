# UV32 FOUNDRY — Architecture and Compatibility Gate

**Status:** 0.1.0 browser simulator / hardware target unverified  
**Relationship:** Companion research prototype in the DX-BAIT repository

## Goal

Build an original software platform with a clean separation between an application core, hardware abstraction interfaces, revision-specific board support and host-side tools. The first deliverable is a browser simulator and local profile editor, not embedded firmware.

## RadioFoundry-inspired concepts

RadioFoundry demonstrates a useful high-level structure: a reusable core, a hardware abstraction boundary, and a per-radio board layer. UV32 FOUNDRY adopts that architectural pattern as a design idea, but uses original implementation and does not reuse RadioFoundry code.

A key compatibility distinction: RadioFoundry lists the **Baofeng DM-32UV** as supported. This does not establish support for the separate Baofeng **UV-32**.

## Proposed source layers

```text
uv32-foundry/
  index.html             browser simulator entry
  styles.css             responsive UI theme
  app.js                 local demo behavior and profile storage
  README.md              run instructions and scope
  test_app.py             static structure and guardrail tests

future (not yet implemented):
  core/                   portable app state
  hal/                    narrow peripheral interfaces
  boards/<verified-rev>/  evidence-backed device descriptor and drivers
  host/                   simulator, validators and test fixtures
```

## Implementation status

| Component | Status |
|---|---|
| Browser simulator | Implemented |
| Profile editor | Local-only browser storage and JSON import/export |
| Spectrum / waterfall | Synthetic visual data only |
| APRS-style / sky panels | Fictional local samples only |
| Portable C core | Not part of this companion branch; existing DX-BAIT core remains separate |
| UV-32 hardware description | Unknown |
| Device drivers / programming protocol | Not implemented |
| Embedded build target | Intentionally undefined |
| Firmware image / flashing package | Not implemented |

## Compatibility evidence still required

- Exact model, region/SKU and hardware revision from normal product markings.
- Manufacturer documentation identifying the processor and memory configuration.
- Official display controller, resolution, bus and pin mapping.
- Documented keypad/input interface.
- Documented supported host programming/update interface and format.
- Manufacturer-supported recovery and rollback documentation.

The public product description of a screen size or charging connector is not sufficient to select a microcontroller board target or write a device driver.

## Development gates

A. Evidence collection — exact hardware identity and revision-specific documents.  
B. Architecture review — generic interfaces remain independent of board-specific code.  
C. Host validation — mocked peripherals and tests run without a radio.  
D. Independent engineering review — electrical, manufacturer and recovery documentation reviewed by qualified personnel.  
E. Separate deployment decision — no simulator test or host build authorizes a physical device update.

Until those gates are satisfied, this repository only provides an offline browser simulator. It does not use USB, Bluetooth, location, RF, bootloader or firmware-update APIs.

## References

- RadioFoundry project and radio support status: https://github.com/RadioFoundry/RadioFoundry
- Existing DX-BAIT UV-32 compatibility investigation: `docs/UV32_COMPATIBILITY.md`
