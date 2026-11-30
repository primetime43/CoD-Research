# MW3 1.24 Engine Addresses

seb5594 opened the thread on July 5, 2014 with a 1.24 symbol list focused on HUD elements. The entries below include the script-facing HUD calls, renderer entry points, and script helpers needed to identify the relevant subsystems in a disassembly. The post does not identify a region or executable hash. [Some Addresses (1.24)](https://nextgenupdate.com/forums/modern-warfare-3-mods-patches-tutorials/746029-some-addresses-124a-3.html)

| Subsystem | Symbol | Address |
| --- | --- | --- |
| HUD script | `HECmd_SetText` | `0x00188BA0` |
| HUD script | `HECmd_SetClock` | `0x00189400` |
| HUD script | `HECmd_SetClockUp` | `0x00189440` |
| HUD script | `HECmd_SetValue` | `0x00189480` |
| HUD script | `HECmd_SetWaypoint` | `0x00189538` |
| HUD script | `HECmd_FadeOverTime` | `0x00189828` |
| HUD script | `HECmd_ScaleOverTime` | `0x00189940` |
| HUD script | `HECmd_MoveOverTime` | `0x00189A58` |
| HUD script | `HECmd_Reset` | `0x00189CA8` |
| HUD script | `HECmd_Destroy` | `0x00189D08` |
| HUD lifecycle | `HudElem_SetDefaults` | `0x00187168` |
| HUD lifecycle | `HudElem_DestroyAll` | `0x001872E8` |
| HUD lifecycle | `Scr_FreeHudElem` | `0x001BB09C` |
| HUD rendering | `BG_LerpHudColors` | `0x00020110` |
| HUD rendering | `GetSortedHudElems` | `0x000745A4` |
| HUD rendering | `DrawSingleHudElem2d` | `0x00075C48` |
| HUD rendering | `CG_Draw2dHudElems` | `0x000763B0` |
| UI | `UI_AnyMenuVisible` | `0x003CB0C0` |
| Script VM | `Scr_GetFloat` | `0x002204B0` |
| Script VM | `Scr_GetString` | `0x00220948` |
| Script VM | `Scr_GetConstString` | `0x00215794` |
| Script VM | `FindVariableIndexInternal2` | `0x00212880` |
| Script strings | `SL_ConvertToString` | `0x00210FE0` |
| Script strings | `SL_GetStringForVector` | `0x00211F20` |
| Brushmodels | `SP_script_brushmodel` | `0x001B6F18` |
| Brushmodels | `SV_SetBrushModel` | `0x0022925C` |
| Entities | `SV_LinkEntity` | `0x00237848` |
| Entities | `SV_UnlinkEntity` | `0x002377B8` |

The author suggests that HUD allocation is part of `Gscr_NewHudElement` in MW2 and MW3. Treat this as a hypothesis to check against the two executables. The thread also includes examples of the type names in the function signatures, such as `scr_entref_t`, `hudelem_s`, and `game_hudelem_s`. [NextGenUpdate discussion](https://nextgenupdate.com/forums/modern-warfare-3-mods-patches-tutorials/746029-some-addresses-124a-3.html)

## PS3 client and entity arrays

A 1.24 C++ thread gives the client base and stride in its `G_Client` helper. A later PS3 discussion reports the same values and shows an entity array with a different base and stride. In both examples, the stride is the distance between indexed entries in bytes. These are community-reported runtime locations. [1.24 C++ script thread](https://nextgenupdate.com/forums/modern-warfare-3-mods-patches-tutorials/755639-124cscript-thread-2.html) · [PS3 address discussion](https://nextgenupdate.com/forums/modern-warfare-3-questions-inquiries/936998-rpc-help.html)

| Array | Reported base | Entry stride |
| --- | --- | --- |
| `G_Client` | `0x0110A280` | `0x3980` |
| `G_Entity` | `0x00FCA280` | `0x0280` |

The C++ thread uses a three-float position at entity-relative offset `0x138`. This is a field offset from a single entity entry. [Position example](https://nextgenupdate.com/forums/modern-warfare-3-mods-patches-tutorials/755639-124cscript-thread-2.html)

## PS3 1.24 renderer and DVar symbols

SC58's August 2013 list gives addresses and declarations for engine functions. A later PS3 discussion repeats several of the addresses, including `R_RegisterFont` and `Dvar_GetBool`. The posts leave the executable hash and region unspecified. [SC58's 1.24 list](https://nextgenupdate.com/forums/modern-warfare-3-mods-patches-tutorials/681262-124-address-functions.html) · [Later PS3 discussion](https://nextgenupdate.com/forums/modern-warfare-3-questions-inquiries/936998-rpc-help.html)

| Area | Symbol | Reported address |
| --- | --- | --- |
| Renderer | `R_AddCmdDrawText` | `0x00393640` |
| Renderer | `R_AddCmdDrawTextWithEffects` | `0x003937C0` |
| Renderer | `R_AddCmdDrawStretchPic` | `0x00392D78` |
| Renderer | `R_RegisterFont` | `0x003808B8` |
| Renderer | `R_NormalizedTextScale` | `0x003808F0` |
| Client UI | `CL_DrawText` | `0x000D9490` |
| Client UI | `UI_DrawLoadBar` | `0x0023A730` |
| Asset lookup | `Material_RegisterHandle` | `0x0038B044` |
| Configuration | `Dvar_GetBool` | `0x00291060` |
| Configuration | `Dvar_GetInt` | `0x002910DC` |
| Configuration | `Dvar_GetFloat` | `0x00291148` |

The three DVar getters take the DVar name as a string. The posted `CL_DrawText` and `UI_DrawLoadBar` declarations take a `ScreenPlacement*` first. [SC58's published declarations](https://nextgenupdate.com/forums/modern-warfare-3-mods-patches-tutorials/681262-124-address-functions.html)

## Separate DVar address collection

The 2013 DVar thread lists configuration symbols and addresses. A reply identifies the table as Xbox 360. Its title update remains unspecified. These examples preserve one consecutive group for foliage audio. [MW3 Dvar Offsets](https://nextgenupdate.com/forums/modern-warfare-3-mods-patches-tutorials/623217-mw3-dvar-offsets.html)

| DVar | Address |
| --- | --- |
| `bg_foliagesnd_minspeed` | `0x83777034` |
| `bg_foliagesnd_maxspeed` | `0x83777078` |
| `bg_foliagesnd_slowinterval` | `0x837770BC` |
| `bg_foliagesnd_fastinterval` | `0x83777100` |
| `bg_foliagesnd_resetinterval` | `0x83777144` |

The reported addresses in this group are `0x44` bytes apart. The spacing alone does not establish the size of a general DVar record.

## Xbox 360 TU24 engine addresses

XeCrout's October 2018 Se7enSins thread labels this collection MW3 TU24. The opening post gives the renderer, asset-index, and HUD addresses below. It leaves the media ID and executable hash unspecified. [Se7enSins MW3 TU24 collection](https://www.se7ensins.com/forums/threads/sv-dvar-get-bool-dvar-get-string-mw3-tu24-updated-offsets-add-yours.1736560/)

| Subsystem | Symbol | Reported address |
| --- | --- | --- |
| Renderer | `R_AddCmdDrawText_t` | `0x8241F9E0` |
| Renderer | `R_AddCmdDrawStretchPic_t` | `0x8241F288` |
| Renderer | `R_AddCmdDrawTextEff_t` | `0x824203E8` |
| Renderer | `CL_DrawText` | `0x82174C78` |
| Asset lookup | `G_LocalizedStringIndex` | `0x8226E0A0` |
| Asset lookup | `G_MaterialIndex` | `0x8226E180` |
| HUD lifecycle | `HudElem_Alloc` | `0x8223D260` |
| HUD lifecycle | `HudElem_ClearTypeSettings` | `0x8223D148` |
| HUD lifecycle | `HudElem_ClientDisconnect` | `0x8223D3C8` |
| HUD lifecycle | `HudElem_DestroyAll` | `0x8223D428` |
| HUD lifecycle | `HudElem_Free` | `0x8214CCB8` |
| HUD lifecycle | `HudElem_SetDefaults` | `0x8223D198` |

### Conflicting DVar accessor reports

The opening post gives `0x8232E2C8` for `Dvar_GetBool`, which ZZ9 x iHaXoRZz also lists alongside `Dvar_GetString` at `0x8232E488`. tekcoR gives a different address for each accessor. The thread leaves the reason for the difference unresolved. [Se7enSins MW3 TU24 discussion](https://www.se7ensins.com/forums/threads/sv-dvar-get-bool-dvar-get-string-mw3-tu24-updated-offsets-add-yours.1736560/)

| Symbol | XeCrout / ZZ9 x iHaXoRZz | tekcoR |
| --- | --- | --- |
| `Dvar_GetBool` | `0x8232E2C8` | `0x82544AE0` |
| `Dvar_GetString` | `0x8232E488` | `0x825486F0` |

## November 2011 DVar captures

cabooose published distinct captures labeled `default` and `default_mp`. Each record carries a name, flags, type, a latched marker, and a captured value. The post leaves the exact title update and media ID unspecified. The `default` text advertises 1,632 entries and contains 1,629 lines beginning with `Name:`. The `default_mp` text advertises 1,892 entries and contains 1,892 such lines. The source leaves the reason for the difference unspecified. [Se7enSins DVar dump](https://www.se7ensins.com/forums/threads/modern-warfare-3-dvar-dump-full-info.602859/) · [default capture](https://pastebin.com/raw/wLAx58z2) · [default_mp capture](https://pastebin.com/raw/b2ByEQMj)

| Name | Type | Flags | Latched | `default` value | `default_mp` value |
| --- | --- | --- | --- | --- | --- |
| `com_maxfps` | Int | `0x0000` | False | `60` | `60` |
| `cg_drawFPS` | Enum | `0x0000` | False | `0` | `0` |
| `r_dof_enable` | Bool | `0x0000` | False | True | True |
| `wideScreen` | Bool | `0x2000` | True | False | False |
| `g_gametype` | String | `0x0482` | False | — | `war` |
| `ui_mapname` | String | `0x0000` | False | — | `mp_seatown` |

The map and mode values describe the multiplayer capture. The dump keeps the type separate from the value representation, so a displayed zero can be an enum value.
