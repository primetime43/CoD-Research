# PS3 Engine Symbols

TheGreenPlanet posted this CoD4 PS3 symbol list on July 24, 2016. The post gives no title-update number or executable hash, and the author says the addresses were untested. Use them as leads for identifying symbols in a matching executable. [NextGenUpdate source](https://nextgenupdate.com/forums/modern-warfare-cod4-mods-patches-tutorials/918439-call-duty-4-addresses-offsets-structs-scripts.html)

## Data locations

| Reported label | Address |
| --- | --- |
| PowerPC TOC | `0x6C6988` |
| `cg_s` | `0x10B50100` |
| `centity` | `0x10B50110` |
| `ClientActive` | `0x122A4D84` |

The post does not identify whether the three data locations hold pointers or complete objects.

## Function addresses

| Area | Symbol | Address |
| --- | --- | --- |
| Client | `CL_DrawText` | `0x08E198` |
| Client | `CL_DrawStretchPicPhysical` | `0x07A898` |
| Client | `CG_DObjGetWorldTagPos` | `0x0475D0` |
| Client | `Com_GetClientDObj` | `0x164A00` |
| Configuration | `Dvar_GetString` | `0x1D4E48` |
| Configuration | `Dvar_GetBool` | `0x1D4F10` |
| Configuration | `Dvar_GetInt` | `0x1D6E10` |
| Input | `Key_IsDown` | `0x089928` |
| Renderer | `Material_RegisterHandle` | `0x3076F8` |
| Renderer | `R_AddCmdDrawStretchPicFlipST` | `0x30FA18` |
| Renderer | `R_AddCmdDrawStretchPic` | `0x30F158` |
| Renderer | `R_AddCmdDrawText` | `0x30DF20` |
| Renderer | `R_AddCmdDrawStretchPicRotateXY` | `0x30F660` |
| Renderer | `R_RegisterFont` | `0x2F6C60` |
| Renderer | `ScrPlace_ApplyRect` | `0x0B2958` |
| Strings | `SL_ConvertToString` | `0x17F2B8` |
| Strings | `va` | `0x1E0C80` |

For the separate entity and client field lists already in the wiki, see [Client Offsets](Clients.md).
