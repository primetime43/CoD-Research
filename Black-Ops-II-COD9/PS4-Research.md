# Black Ops II PS4 Research

The September 2026 Se7enSins reports identify the target as the PS4 release `CUSA57548` version `01.10`. PlayStation lists the 2026 re-release for PS4 and PS5. The DVar archive identifies its captured platform as PS4. [PlayStation release page](https://www.playstation.com/en-us/games/call-of-duty-black-ops-ii/) · [Se7enSins runtime notes](https://www.se7ensins.com/forums/threads/call-of-duty-black-ops-ii-reversal-structs-offsets.1931016/) · [DVar archive thread](https://www.se7ensins.com/forums/threads/call-of-duty-black-ops-ii-all-dvars-for-ps4-ps5-version.1931015/)

## DVar registration archive

Inhibitor's `ALL_BO2_DVARS.zip` contains JSON and tab-separated text. Its metadata describes a static extraction from memory images for `codmp`, `codzm`, and `eboot`. The JSON contains 7,260 registration rows, 2,420 per module, and 2,397 distinct names across the archive. The ZIP inspected for this page has SHA-256 `5da85a049e4876783fced476d9466c76c6cbc88dfa3b649af52441217797929c`. [DVar archive thread](https://www.se7ensins.com/forums/threads/call-of-duty-black-ops-ii-all-dvars-for-ps4-ps5-version.1931015/)

Each registration row gives the module, type, captured default, minimum, maximum, flags, group hash, global DVar pointer location, and registration call site. The two location columns are image offsets in the named module. A default tagged `register` records a processor register and leaves the value unresolved. The archive's notes identify float immediates as IEEE 754 bit patterns. [DVar archive thread](https://www.se7ensins.com/forums/threads/call-of-duty-black-ops-ii-all-dvars-for-ps4-ps5-version.1931015/)

| Name | Module | Type | Default as recorded | Pointer global | Call site |
| --- | --- | --- | --- | --- | --- |
| `com_maxfps` | `codmp` | `int` | `60` | `0x2425FE8` | `0x374E6D` |
| `com_maxfps` | `codzm` | `int` | `60` | `0x2425ED8` | `0x374D5D` |
| `com_maxfps` | `eboot` | `int` | `60` | `0x2416148` | `0x364FCD` |
| `mapname` | `codmp` | `string` | Unspecified | — | `0x26FD3E` |
| `mapname` | `codmp` | `string` | Register `rbx` | `0x27AE778` | `0x3A5A51` |

The two `mapname` records illustrate why the module and call site matter when comparing entries. The archive also reports `0x5000` as the captured default of the Boolean `r_dof_enable`; the immediate's meaning remains unverified. [DVar archive thread](https://www.se7ensins.com/forums/threads/call-of-duty-black-ops-ii-all-dvars-for-ps4-ps5-version.1931015/)

## Reported runtime symbols

The reversal post gives a rebase of `0x0` for `CUSA57548` version `01.10`. These are the post's reported offsets. The post leaves the executable hash and the module owning the symbol table unspecified. [Se7enSins runtime notes](https://www.se7ensins.com/forums/threads/call-of-duty-black-ops-ii-reversal-structs-offsets.1931016/)

| Symbol | Reported offset |
| --- | --- |
| `CG_DrawBigFPS` | `0x4CB40` |
| `CG_DrawRotatedPicPhysical` | `0x57350` |
| `R_RegisterFont` | `0x11FB60` |
| `Material_RegisterHandle` | `0x766DC0` |
| `ScreenPlacement` | `0x10B3748` |
| `GScr_AllocString` | `0x271BB0` |

The post's client-game example reads an array pointer at image offset `0xEC8A20`, uses a `0x8B400`-byte stride for each local client, and places predicted player state at offset `0x480A8` from the start of that client's entry. The stride and the field offset describe two different steps in the lookup. [Client-game layout example](https://www.se7ensins.com/forums/threads/call-of-duty-black-ops-ii-reversal-structs-offsets.1931016/)

The companion executable post names `EBOOT.elf`, `CODMP.elf`, and `CODZM.elf`. Those files were not inspected for this page. [Se7enSins PS4 executable inventory](https://www.se7ensins.com/forums/threads/call-of-duty-black-ops-ii-eboot-codmp-codzm-elf-dumps.1931013/)
