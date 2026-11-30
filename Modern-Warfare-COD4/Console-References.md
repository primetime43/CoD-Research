# CoD4 Console Command Names

A NextGenUpdate list records CoD4 console command spellings. The post does not identify a build or platform for the list. This selection covers commands useful when identifying console, rendering, filesystem, and session diagnostics. Availability can depend on the executable and game context. [Cod4 Commands](https://nextgenupdate.com/forums/call-duty-4-modern-warfare/276995-cod4-commands.html)

| Area | Command names |
| --- | --- |
| DVar inspection | `dvarlist`, `dvardump` |
| Console channels | `con_channellist`, `con_visiblechannellist` |
| Renderer | `imagelist`, `r_smc_stats` |
| Filesystem and search paths | `dir`, `fdir`, `path`, `fullpath` |
| Session data | `clientinfo`, `configstrings`, `serverinfo`, `systeminfo`, `status` |
| Memory and network | `meminfo`, `net_dumpprofile` |

A separate CVar/DVar post records configurable names and example values. Those values describe the posted list, which includes a Windows installation path. Use a matching build to establish defaults and available settings. [CoD4 CVar/DVar list](https://nextgenupdate.com/forums/call-duty-4-modern-warfare/445817-cod4-cvardvar-list-big-list.html)

## Xbox 360 rendering DVars

itchannel's April 2010 Se7enSins collection explicitly targets Xbox 360. Its examples show `cg_drawFPS` receiving the string `Simple` and group `scr_art_tweak`, `scr_art_tweak_message`, `r_glowUseTweaks`, and `r_filmUseTweaks` in a rendering tweak example. The post leaves the title update and the stock values unspecified. [Se7enSins CoD4 Managed Code List](https://www.se7ensins.com/forums/threads/cod-4-managed-code-list.193894/)

## GSC input method names

Antics's August 2011 collection shows script-side input polling methods and a second example that forwards the results using `notify`. The button strings in the table are labels passed to the example's notifications. The post leaves the exact build unspecified. [Se7enSins CoD4 input examples](https://www.se7ensins.com/forums/threads/cod4-managed-code-list.550304/)

| Method | Notification label in the example |
| --- | --- |
| `UseButtonPressed` | `X` |
| `AttackButtonPressed` | `RT` |
| `AdsButtonPressed` | `LT` |
| `secondaryOffhandButtonPressed` | `LB` |
| `FragButtonPressed` | `RB` |
| `MeleeButtonPressed` | `RS` |

The original `RS` line spells `notify` as `nofify`. The method and label above come from that line. [Se7enSins CoD4 input examples](https://www.se7ensins.com/forums/threads/cod4-managed-code-list.550304/)
