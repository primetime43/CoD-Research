# MW2 Xbox 360 Engine and DVar Research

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
