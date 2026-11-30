# MW2 Xbox 360 Engine and DVar Research

## GSC builtin registration list

CraigChrist8239's March 2010 Se7enSins collection lists builtins registered by the Xbox 360 XEX. Each row gives the script name, its native handler address, and a `DevOnly` flag. The post discusses TU6 and TU7 elsewhere and leaves the builtin table's exact executable and title update unspecified. The engine addresses in the next section come from a separate TU8 collection. [Se7enSins MW2 Managed Code List](https://www.se7ensins.com/forums/threads/managed-code-list.178815/)

| Builtin | Reported handler | `DevOnly` |
| --- | --- | --- |
| `print` | `0x8223F7F0` | `0x01` |
| `println` | `0x8223F868` | `0x01` |
| `isdefined` | `0x8223FC78` | `0x00` |
| `getdvar` | `0x82240180` | `0x00` |
| `getdvarint` | `0x82240208` | `0x00` |
| `getdvarfloat` | `0x82240298` | `0x00` |
| `newhudelem` | `0x8222B7B0` | `0x00` |
| `newclienthudelem` | `0x8222B800` | `0x00` |
| `newteamhudelem` | `0x8222B878` | `0x00` |
| `settext` | `0x8222B9F0` | `0x00` |
| `setshader` | `0x8222BB88` | `0x00` |
| `changefontscaleovertime` | `0x8222C658` | `0x00` |

## TU7 rendering and loading symbols

Im A Hooker's May 2012 Se7enSins post is tagged Xbox 360 and labels the addresses TU7. It gives C-style signatures for the client drawing and loading routines. The media ID and executable hash are unspecified. [Se7enSins TU7 function list](https://www.se7ensins.com/forums/threads/mini-release-mw2-tu7-a-few-functions-with-adresses-list.726466/)

| Symbol | Reported address | Arguments of interest in the declaration |
| --- | --- | --- |
| `CL_StartLoading` | `0x82138A10` | Map and game-type strings |
| `CL_DrawRect` | `0x82139348` | Integer position and dimensions, color pointer |
| `CL_DrawTextPhysical` | `0x82146178` | Character limit, font pointer, floating-point position and scale, color, style |
| `CL_DrawTextWithCursor` | `0x82146378` | Screen placement pointer, alignment, cursor position and character, text drawing arguments |
| `CL_RegisterFont` | `0x82146488` | Font name and image-track argument |
| `R_RegisterFont` | `0x8234DC20` | Font name and image-track argument |

## TU8 engine symbols

DArK x1337HaX's May 2013 TU8 collection includes the following absolute addresses in its C++ examples. It leaves the media ID and executable hash unspecified. CraigChrist8239's Xbox 360 TU8 source independently declares `Dvar_GetString` at the same address, taking a DVar name and returning a character pointer. [Se7enSins TU8 Managed Code List](https://www.se7ensins.com/forums/threads/tu8-managed-code-list-post-codes-sources-here-c-and-c.922574/) · [TU8 DVar source](https://github.com/rheard/The-Tesseract-on-Xbox-360-for-Modern-Warfare-2/blob/master/Dvar.cpp)

| Area | Symbol | Reported address |
| --- | --- | --- |
| Configuration | `Dvar_GetString` | `0x8229F118` |
| HUD allocation | `HudElem_Alloc` | `0x821DF9C0` |
| HUD asset lookup | `G_LocalizedStringIndex` | `0x8220C838` |
| HUD asset lookup | `G_MaterialIndex` | `0x8220C9F8` |
| Script VM | `Scr_AddEntity` | `0x82209580` |
| Script VM | `Scr_AddFloat` | `0x8224C450` |
| Script VM | `Scr_AddInt` | `0x8224C3D0` |
| Script VM | `Scr_AddString` | `0x8224C6A8` |
| Script VM | `Scr_AddVector` | `0x8224C850` |
| Script VM | `Scr_GetInt` | `0x8224B6E8` |

The TU8 example queries `ui_mapname` and `ui_gametype` by name through `Dvar_GetString`. Its HUD example stores the result of `G_LocalizedStringIndex` in the element's text field. [Se7enSins TU8 examples](https://www.se7ensins.com/forums/threads/tu8-managed-code-list-post-codes-sources-here-c-and-c.922574/)

## Multiplayer perk identifiers

The Managed Code List links to CraigChrist8239's separate inventory of strings extracted from `common_mp.ff`. The perk section includes the names below. The inventory leaves the exact platform and title update unspecified, and a string in the dump only establishes that the name was present in the extracted data. [Se7enSins weapon and perk names](https://www.se7ensins.com/forums/threads/all-weapon-and-perk-names.175969/)

| Example strings from the perk inventory |
| --- |
| `specialty_marathon`, `specialty_lightweight`, `specialty_scavenger`, `specialty_coldblooded` |
| `specialty_extendedmelee`, `specialty_fastsprintrecovery`, `specialty_fastreload`, `specialty_bulletpenetration` |
| `specialty_gpsjammer`, `specialty_grenadepulldeath`, `specialty_automantle`, `specialty_spygame` |

## Diagnostic DVars from a separate Xbox 360 listing

IgFilmsV2's February 2024 list supplies these names and values. Its title update and capture conditions are unspecified. For example, the listing records `Off` for `cg_drawFPS` and `0` for `cg_drawScriptUsage`. The table retains those spellings for comparison with other captures. [Se7enSins Xbox 360 DVar list](https://www.se7ensins.com/forums/threads/all-xbox-360-mw2-dvars.1853693/)

| DVar | Listed value | Purpose in the list |
| --- | --- | --- |
| `cg_debugInfoCornerOffset` | `0` | Offsets diagnostic displays from the top-right corner |
| `cg_drawFPS` | `Off` | Frame-rate display |
| `cg_drawFPSLabels` | `1` | Labels for frame-rate diagnostics |
| `cg_drawMaterial` | `Off` | Material diagnostics |
| `cg_drawScriptUsage` | `0` | Script usage diagnostics |
| `cg_drawSnapshot` | `0` | Snapshot diagnostics |
| `cg_drawStatsSource` | `0` | Stats source display |

## DVar record declaration

CraigChrist8239's July 2012 Xbox 360 header describes `dvar_s` with the name pointer, flags, type, and modified flag first. It then gives three `DvarValue` unions in current, latched, and reset order, followed by a `DvarLimits` union and a next pointer. The published TU8 source repeats this member order and the same type enum. These sources supply C declarations. A matching build or compiler layout is needed to confirm byte offsets and padding. [Se7enSins Dvar.h thread](https://www.se7ensins.com/forums/threads/release-dvar-h.748522/) · [Original header](Archives/Xbox-360-Dvar-Header-2012.md) · [TU8 header](https://github.com/rheard/The-Tesseract-on-Xbox-360-for-Modern-Warfare-2/blob/master/Dvar.h)

| Type code | Label in the declarations |
| --- | --- |
| `0x00` | Bool |
| `0x01` | Float |
| `0x02`–`0x04` | Vec2, Vec3, Vec4 |
| `0x05` | Int |
| `0x06` | Enum |
| `0x07` | String |
| `0x08` | Color |
| `0x09` | DevTweak |

The 2012 header lists `Dvar_GetString` at `0x8229F0A0` and leaves its title update unspecified. The TU8 address listed above is `0x8229F118`, `0x78` bytes higher. The later use of the same declaration does not establish that its associated addresses carry across builds. [Original header](Archives/Xbox-360-Dvar-Header-2012.md) · [TU8 DVar source](https://github.com/rheard/The-Tesseract-on-Xbox-360-for-Modern-Warfare-2/blob/master/Dvar.cpp)
