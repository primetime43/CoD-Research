# PS3 Memory Offsets

Community-reported addresses and byte offsets from the opening post of seb5594's May 27, 2014 thread. Treat them as leads for identifying fields in a matching build. The tables preserve source labels where the underlying field name is unknown. [MW2 Address & Script Collection, post #1](https://nextgenupdate.com/forums/modern-warfare-2-mods-patches-tutorials/736285-mw2-address-script-collection-1.html#post5827250)

See also the [engine function list](Function-Addresses.md) and [multiplayer map names](Multiplayer-Map-Names.md).

## Title update 1.14 HUD element pool

iMCSx's July 2013 PS3 example indexes HUD records at `0x012E9858` with a `0xB4`-byte stride. The table records the labels and write widths in the posted helpers. The source leaves the executable hash and region unspecified. [NextGenUpdate 1.14 HUD example](https://nextgenupdate.com/forums/modern-warfare-2-mods-patches-tutorials/672537-release-hud-elements-stats-all-clients-1-14-a-2.html)

| Field | Entry-relative offset | Representation in the example |
| --- | --- | --- |
| X and Y | `0x08`, `0x04` | 32-bit floats, in the order named by the helper |
| Font scale | `0x14` | 32-bit float |
| Font index | `0x28` | 32-bit unsigned value |
| Relative alignment and alignment | `0x2C`, `0x30` | 32-bit unsigned values |
| Color and glow color | `0x34`, `0x8C` | Packed 32-bit colors |
| Width and height | `0x48`, `0x44` | 32-bit signed values |
| Shader index | `0x4C` | 32-bit unsigned value |
| Text index | `0x84` | 32-bit unsigned value |
| Flags and client index | `0xA4`, `0xA8` | 32-bit values |

The helper's type constants are `0` for null, `1` for text, and `6` for shader. Its alignment constants are `1` for left, `2` for right, and `5` for center. The allocator example starts at slot 50 when reset. That is the helper's chosen starting slot. [NextGenUpdate HUD constants and allocation example](https://nextgenupdate.com/forums/modern-warfare-2-mods-patches-tutorials/672537-release-hud-elements-stats-all-clients-1-14-a-2.html)

## Client and entity arrays

For each array, the entry address is the base address plus the zero-based index multiplied by the entry size.

| Array | Base address | Entry size |
| --- | --- | --- |
| `gclient_s` | `0x14E2200` | `0x3700` |
| `gentity_s` | `0x1319800` | `0x280` |

## Client-relative offsets

These byte offsets are relative to the start of a `gclient_s` entry. The post credits SC58 for the akimbo fields, Mango_Knife for the kill/scare and UAV entries, Mega Mister for the explosive-bullet entry, and DArK x1337HaX for the Xbox offsets behind the recoil and spread examples.

| Field or source label | Offset | Type or context |
| --- | --- | --- |
| Red boxes | `0x13` | |
| Origin | `0x1C` | Three floats |
| Kill and scare | `0x24` | Two bytes in the example. This falls inside the three-float origin span reported above. |
| Velocity | `0x30` | Three floats |
| Show map | `0x1B7` | |
| Secondary akimbo | `0x25D` | |
| Secondary camo | `0x25E` | Byte |
| Primary akimbo | `0x267` | |
| Primary camo | `0x268` | Byte |
| Current weapon in hand | `0x2B4` | Int32. The script adjusts the displayed index for eight maps. |
| No recoil | `0x2BC` | Int32 |
| No spread | `0x2D0` | Int32 |
| Ammo fields | `0x2DC`, `0x2EC`, `0x354`, `0x360`, `0x370`, `0x378` | Int32. The script lists `0x378` twice. |
| Explosive bullet | `0x428` | Two bytes |
| Perks | `0x42A` | `0x28` bytes in the example |
| Match points | `0x3198` | Int32 |
| Match deaths | `0x319C` | Int32 |
| Match kills | `0x31A0` | Int32 |
| Lag client | `0x31AF` | |
| Client name | `0x3208` | |
| God mode | `0x3228` | Int32 in the example |
| Player speed | `0x323C` | Float |
| In-game client name | `0x3290` | |
| Normal UAV | `0x32E6` | |
| Counter UAV | `0x32EB` | |
| Movement flags | `0x3420` | Int32 |
| Player alive | `0x345C` | Byte, `0x00` alive and `0x01` dead |

## Other addresses in scripts

| Field or purpose | Address | Context |
| --- | --- | --- |
| In-game state | `0x01D17A8C` | Boolean |
| Current map string | `0xD495F4` | Used by [the map-name lookup](Multiplayer-Map-Names.md) |
| Title ID string | `0x10010251` | Compared with `BLUS30377`, `BLES00683`, `BLES00684`, `BLES00685`, `BLES00686`, and `BLES00687` |
| Controller input string | `0x34750E9F` | Base with a per-client stride of `0x97F80` in AlmightySo's example |
| In-game keyboard function | `0x238070` | Credited to therifboy and seb5594, with the MW2 port by Shark. The posted example has incomplete expressions. |
| In-game keyboard status | `0x203B4C` | Int32 in the example |
| In-game keyboard text | `0x2510E22` | String |

## Non-host code addresses

SC58 reports these addresses as Int32 code patch sites.

| Source label | Address |
| --- | --- |
| Steady Aim | `0x335E0` |
| Red Boxes | `0x496F4` |
| Laser | `0x8C7B8` |
| No Recoil | `0x9342C` |
| Invalid Chars Check | `0x2383A8` |

## Host stats

The opening post credits primetime43 for the stats table and seb5594 for the class-name formula.

| Field | Address |
| --- | --- |
| Name | `0x01F9F11C` |
| Prestige | `0x01FF9A9C` |
| XP | `0x01FF9A94` |
| Score | `0x01FF9AA4` |
| Kills | `0x01FF9AA8` |
| Deaths | `0x01FF9AB0` |
| Assists | `0x01FF9AB8` |
| Headshots | `0x01FF9ABC` |
| Time played | `0x01FF9AC8`, `0x01FF9ACC` |
| Wins | `0x01FF9ADC` |
| Losses | `0x01FF9AE0` |
| Ties | `0x01FF9AE4` |
| Win streak | `0x01FF9AE8` |
| Kill streak | `0x01FF9AAC` |
| Accolades | `0x01FF9297` through `0x01FF944F` |
| Challenges | `0x01FFA0C7` |
| Custom class names | `0x01FF9E2C + (class index × 0x40)` for class indices 1 through 10 |

Mango_Knife gives a challenge-data span of `0x01FFA0C7` through `0x01FFA2A7` in a follow-up. [NextGenUpdate reply](https://nextgenupdate.com/forums/modern-warfare-2-mods-patches-tutorials/736285-mw2-address-script-collection-1.html#post5833612)

## FPS display

Reported by SC58.

| Field | Address |
| --- | --- |
| FPS display toggle | `0x00253AC8` |
| Text size | `0x007291A4` |
| Text position | `0x00729418`, `0x00729318` |
| Menu text | `0x00577570` |

## HUD element layout in 1.14

iMCSx's pinned July 2013 release reports a stride of `0xB4` between PS3 HUD elements. The offsets below come from the public `HudStruct` declaration and are relative to one HUD entry. They preserve the author's labels, including the ordering of the X and Y fields. The author describes the alignment work as incomplete. [Pinned HUD Elements and Stats thread](https://nextgenupdate.com/forums/modern-warfare-2-mods-patches-tutorials/672537-release-hud-elements-stats-all-clients-114a.html)

| Field | Offset |
| --- | --- |
| Y position | `0x04` |
| X position | `0x08` |
| Font size | `0x14` |
| Font | `0x28` |
| Relative alignment | `0x2C` |
| Alignment | `0x30` |
| Color | `0x34` |
| Height | `0x44` |
| Width | `0x48` |
| Shader | `0x4C` |
| Text | `0x84` |
| Glow color | `0x8C` |
| Flags | `0xA4` |
| Client index | `0xA8` |

## Playlists

SC58 lists these addresses in the Global Thermonuclear War section. The associated filename identifies version 1.14 for that example.

| Playlist | Address |
| --- | --- |
| Team Deathmatch | `0x01CA2F3C` |
| Mercenary Team Deathmatch | `0x01CA597C` |
| Free-for-All | `0x01CA83BC` |
| Domination | `0x01CAADFC` |
| Ground War | `0x01CAD83C` |
| Demolition | `0x01CB027C` |
| Sabotage | `0x01CB2CAC` |
| Headquarters Pro | `0x01CB56FC` |
| Search and Destroy | `0x01CB813C` |
| Barebones Pro | `0x01CBAB7C` |
| Team Tactical | `0x01CBD5BC` |
| Hardcore Ricochet SD | `0x01CBFFFC` |
| Hardcore Team Deathmatch | `0x01CC2A3C` |
| Third-Person Team Tactical | `0x01CC546C` |
| Team Deathmatch Express | `0x01CC7EBC` |
| Objective Barebones Pro | `0x01CCA8FC` |
| Hardcore Ricochet HQ Pro | `0x01CCD33C` |
| Capture the Flag | `0x01CCFD7C` |
| Hardcore Mosh Pit | `0x01CD27BC` |

## Brushmodels

The opening post credits SC58 for the port and Xx jAmes t xX for the original list.

| Map name | Address |
| --- | --- |
| `mp_afghan` | `0x1394A00` |
| `mp_derail` | `0x1375880` |
| `mp_estate` | `0x1361100` |
| `mp_favela` | `0x1386E00` |
| `mp_highrise` | `0x138C580` |
| `mp_invasion` | `0x1389380` |
| `mp_checkpoint` | `0x1383480` |
| `mp_quarry` | `0x13AF800` |
| `mp_rundown` | `0x137BA00` |
| `mp_rust` | `0x1352B00` |
| `mp_boneyard` | `0x1321500` |
| `mp_nightshift` | `0x1350A80` |
| `mp_subbase` | `0x136F980` |
| `mp_terminal` | `0x1323F80` |
| `mp_underpass` | `0x137CE00` |
| `mp_brecourt` | `0x132B780` |
