# Black Ops Xbox 360 TU11 Multiplayer Materials

DeathRGH's October 2019 Se7enSins post lists 2,655 address/name pairs for Xbox 360 TU11 multiplayer. The dump contains 2,609 distinct names and 2,655 distinct addresses. The listed addresses run from `0x82D2E3F8` through `0x82D812F8` at a constant interval of `0x80` bytes. The post leaves the executable hash, media ID, and meaning of each address unspecified. The interval describes this list and can help identify a matching capture. [Se7enSins TU11 material dump](https://www.se7ensins.com/forums/threads/black-ops-1-xbox-360-tu11-multiplayer-material-dump-with-offsets.1781908/)

| Material name | Reported address |
| --- | --- |
| `$default` | `0x82D2E3F8` |
| `gfx_fxt_misc_missing_fx` | `0x82D2E478` |
| `compass_map_mp_berlinwall2` | `0x82D2E4F8` |
| `compass_map_mp_berlinwall2_wager` | `0x82D2E578` |
| `compass_overlay_map_berlinwall2` | `0x82D2E5F8` |
| `compass_map_mp_discovery2` | `0x82D2E678` |
| `compass_map_mp_discovery2_wager` | `0x82D2E6F8` |
| `compass_overlay_map_discovery2` | `0x82D2E778` |
| `white` | `0x82D30AF8` |
| `hud_icon_ak74u` | `0x82D31CF8` |

## Repeated names

Thirty-six material names appear at multiple addresses. For example, `loadscreen_mp_discovery` appears at `0x82D2FAF8` and `0x82D39078`, and `compassping_squad_mp` appears at `0x82D2F6F8` and `0x82D70478`. Keep all matching rows when using the dump as a name lookup. The second `loadscreen_mp_discovery` row also appears near `compass_map_mp_discovery` at `0x82D3A0F8`, while the earlier compass group uses the `discovery2` stem. [Se7enSins TU11 material dump](https://www.se7ensins.com/forums/threads/black-ops-1-xbox-360-tu11-multiplayer-material-dump-with-offsets.1781908/)
