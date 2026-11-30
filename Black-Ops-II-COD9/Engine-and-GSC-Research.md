# Black Ops II Engine and GSC Research

## PS3 title update 1.13 runtime references

Choco's July 2013 post lists these bases for 1.13. The game entity and client strides match those in the later 1.18 post. The public page renders the end of the 1.13 HUD stride as an emoticon, so the exact stride cannot be read from that line. The source leaves the executable hash and region unspecified. [NextGenUpdate 1.13 HUD and entity addresses](https://nextgenupdate.com/forums/black-ops-2-mods-cheats-guides/672953-113-hud-elem-offsets-plus-some-extras.html)

| Entry array | Reported base | Readable stride |
| --- | --- | --- |
| HUD element | `0x015D5300` | Unconfirmed |
| Game entity | `0x016B4D2C` | `0x31C` |
| Client | `0x0177BD30` | `0x5808` |

The same post lists `G_LocalizedStringIndex` at `0x0027562C` and `G_SetModel` at `0x00276F4C`.

## PS3 title update 1.15 HUD observations

FeverDEX's November 2013 example uses `0x015D8400` as its HUD pool base and clears `0x88` bytes for a new record. The `0x88` length agrees with the later 1.18 report's HUD stride, while the reported pool bases differ. The offsets below are those declared in the 1.15 example. [1.15 HUD element thread](https://nextgenupdate.com/forums/black-ops-2-mods-cheats-guides/697315-115-cexdex-hud-elem-menu-base.html)

| Label or field | Entry-relative offset |
| --- | --- |
| X and Y | `0x00`, `0x04` |
| Font size | `0x0C` |
| Color | `0x18` |
| Glow color | `0x44` |
| Width and height | `0x58`, `0x5A` |
| Text | `0x62` |
| Type | `0x6D` |
| Material | `0x71` |
| Shader offset | `0x74` |
| Client | `0x7C` |

The example converts width and height to two-byte values, passes coordinates as floats, and packs color as RGBA. It declares separate labels for material and shader offset. Its icon helper uses the material label, leaving the purpose of the shader-offset label unconfirmed. [Published helper code](https://nextgenupdate.com/forums/black-ops-2-mods-cheats-guides/697315-115-cexdex-hud-elem-menu-base.html)

## PS3 title update 1.18 runtime references

Shark's 1.18 collection and its examples give the runtime locations below. The client base and stride, entity base, and HUD pool address match the community 1.19 reports later on this page. The entity and HUD strides shown here come from the 1.18 source. [1.18 Address & Script Thread](https://nextgenupdate.com/forums/black-ops-2-mods-cheats-guides/735504-black-ops-2-address-script-thread-118a-2.html)

| Entry array | Base reported for 1.18 | Entry stride |
| --- | --- | --- |
| Client or player state | `0x01780F28` | `0x5808` |
| Game entity | `0x016B9F20` | `0x31C` |
| HUD element | `0x015DDB00` | `0x88` |

| Client field | Offset | Representation reported for 1.18 |
| --- | --- | --- |
| Origin | `0x28` | Three floats |
| Velocity | `0x34` | Three floats |
| Current weapon | `0x1B8` | Int32 |
| Viewmodel | `0x54F4` | Int32 |
| Team | `0x5504` | Int32 |
| Player name | `0x5544` | String |
| Alive indicator | `0x55D0` | Int32 |
| View angles | `0x56BC` | Three floats |

The 1.19 table calls `0x5507` the team offset. The 1.18 example reads a 32-bit value starting at `0x5504`. For a big-endian word, `0x5507` is its least significant byte. That is consistent with the reports describing different access widths to the same field. A matching binary or memory capture is needed to establish that relationship.

Some reported function addresses differ even when the array bases agree. Both functions below are reported `0x1A0` bytes lower in the 1.19 collection than in the 1.18 collection. [1.18 address list](https://nextgenupdate.com/forums/black-ops-2-mods-cheats-guides/735504-black-ops-2-address-script-thread-118a-2.html) · [1.19 address list](https://nextgenupdate.com/forums/black-ops-2-mods-cheats-guides/784570-119-official-offset-thread-jewels-natsu-11.html)

| Symbol | 1.18 address | 1.19 address |
| --- | --- | --- |
| `G_AddEvent` | `0x00279950` | `0x002797B0` |
| `G_ModelIndex` | `0x00276180` | `0x00275FE0` |

## Title update 1.19 engine symbols

S63's December 2016 collection groups function addresses, client data, and stats. This table preserves selected engine symbols. The source does not specify a region or executable hash. Verify the target executable before treating a listed address as portable. [1.19 Offsets and Addresses Collection](https://nextgenupdate.com/forums/black-ops-2-mods-cheats-guides/935507-black-ops-2-offsets-addresses-collection-119updating.html)

| Area | Symbol | Address |
| --- | --- | --- |
| Client | `CG_CalcEntityLerpPositions` | `0x00048A48` |
| Client | `CG_EntityEvent` | `0x00055548` |
| Client | `CG_CheckEvents` | `0x000596E8` |
| Entity lifecycle | `ClientThink_Real` | `0x001DF6B0` |
| Entity lifecycle | `ClientEndFrame` | `0x001E0F88` |
| Entity lifecycle | `ClientSpawn` | `0x001E2604` |
| Entity lifecycle | `ClientDisconnect` | `0x001E2C28` |
| Entity lifecycle | `G_DObjUpdate` | `0x00276E30` |
| Entity lifecycle | `G_AddEvent` | `0x002797B0` |
| Script VM | `GetEntity` | `0x0022D138` |
| Script VM | `FindVariable` | `0x0048FED0` |
| Configuration | `Dvar_GetInt` | `0x00245568` |
| Configuration | `Dvar_GetBool` | `0x003DA948` |
| Weapons | `G_GetWeaponForName` | `0x002A6A48` |
| Weapons | `BG_ValidateWeaponNumber` | `0x005F02F4` |

The posted signatures describe `Dvar_GetInt` as taking a hash, `Dvar_GetBool` as taking a `dvar_t` pointer, and `FindVariable` as taking a script instance followed by a parent ID and name identifier. These are distinct interfaces in the source. [Published signatures](https://nextgenupdate.com/forums/black-ops-2-mods-cheats-guides/935507-black-ops-2-offsets-addresses-collection-119updating.html)

### Additional 1.19 runtime tables

Jewels and Natsu report separate `playerState` and server `client_s` arrays. Their thread also lists `G_AddEvent` at `0x002797B0` and the global HUD element location at `0x015DDB00`, matching the two values in S63's collection. That agreement provides a cross-reference between community posts. [Jewels and Natsu's 1.19 reference](https://nextgenupdate.com/forums/black-ops-2-mods-cheats-guides/784570-119-official-offset-thread-jewels-natsu-11.html)

| Array | Reported base | Entry stride |
| --- | --- | --- |
| `playerState` | `0x01780F28` | `0x5808` |
| Server `client_s` | `0x01BB6600` | `0x4E180` |
| `G_Entity` | `0x016B9F20` | Unspecified in this listing |

| `playerState` field | Offset from entry start |
| --- | --- |
| Origin | `0x28` |
| Health | `0x18` |
| In-game name | `0x5544` |
| Clan tag | `0x55B0` |
| Team | `0x5507` |
| Alive field | `0x55D0` |
| Angles | `0x56BC` |

### DVar record declaration

A reply in the 1.19 thread posts a candidate `dvar_t` declaration. It places name and description pointers first, followed by hash, flags, type, and a modified flag. It then places the current, latched, and reset values in that order, followed by the value domain and a hash-chain link. The reply leaves member offsets and the sizes of `DvarValue` and `DvarLimits` unspecified, so this preserves the reported field order. [DVar structure discussion](https://nextgenupdate.com/forums/black-ops-2-mods-cheats-guides/784570-119-official-offset-thread-jewels-natsu-8.html)

## PS3 campaign HUD in title update 1.19

Black Panther's December 2014 report identifies the campaign executable as `t6_ps3f.self` and labels the list 1.19. It reports a `0x88`-byte HUD stride at a campaign pool base different from the multiplayer series above. The author marks the allocator identification as tentative. [NextGenUpdate 1.19 campaign addresses](https://nextgenupdate.com/forums/black-ops-2-mods-cheats-guides/786628-campaign-addresses-119a.html)

| Reported label | Campaign address |
| --- | --- |
| `G_HudElems` | `0x011795E0` |
| `G_LocalizedStringIndex` | `0x0025DCE4` |
| `G_MaterialIndex` | `0x0025DFA8` |
| `HEcmd_SetText` | `0x00211314` |
| `Scr_ConstructMessageString` | `0x004425D8` |
| Candidate `HudElem_Alloc` | `0x0020E540` |

The posted enum assigns `0x1` to text, `0x4` to map name, `0x5` to game type, `0x6` to material, and `0xD` to waypoint. The declaration places the HUD element inside a wrapper with client, team, and archive fields. Its field order is a community declaration without independently verified byte offsets. [Campaign HUD declaration](https://nextgenupdate.com/forums/black-ops-2-mods-cheats-guides/786628-campaign-addresses-119a.html)

## PS3 compiled GSC in title update 1.02

BuC-ShoTz identified precompiled scripts in a PS3 `patch_mp.ff` and credited aerosol94 for a proposed header. The example is `common_scripts/utility.gsc`. The proposed magic is `80 47 53 43 0D 0A 00 06`. The posted layout then describes a tentative hash, program section offsets and lengths, a script-name offset, and string counts. Those field names were reverse-engineering hypotheses. The post specifically limits the observation to PS3. [Black Ops 2 GSC Info](https://nextgenupdate.com/forums/black-ops-2-mods-cheats-guides/603929-black-ops-2-gsc-info.html)

The example script download requires sign-in. See [FastFiles](FastFiles.md) for the existing platform references.

xensik's gsc-tool describes T6 compiled scripts as a single script-object buffer. Its filename convention uses `.gsc` for server scripts and `.csc` for client scripts. Its compiler and decompiler support T6 on PC, PS3, Xbox 360, and Wii U. This gives a public implementation to compare with the 2012 header proposal for a matching game sample. [gsc-tool formats and supported platforms](https://github.com/xensik/gsc-tool#file-format)

## Xbox 360 TU5 and TU6 addresses

XeGuTu's two Se7enSins posts give these reported addresses for TU5 and TU6. Both threads are tagged Xbox 360 and leave the executable hash and media ID unspecified. [TU5 address list](https://www.se7ensins.com/forums/threads/release-bo2-offsets-tu5.842940/) · [TU6 address list](https://www.se7ensins.com/forums/threads/release-bo2-offsets-tu6.865829/)

| Symbol or source label | TU5 | TU6 |
| --- | --- | --- |
| `playerState_t` | `0x833518C0` | `0x834F7898` |
| `Key_IsDown` | `0x82BC04A0` | `0x82BE0B50` |
| `G_GetWeaponIndexForName` | `0x82393210` | `0x823A54C8` |
| `BG_GetViewmodelWeaponIndex` | `0x8267C9E8` | `0x826933D8` |
| `Dvar_GetBool_t` | `0x824754E0` | `0x82489A50` |

Both lists give four consecutive player-score locations spaced by `0x57F8` bytes. The first location is `0x834D94D0` in TU5 and `0x834FCE60` in TU6. This is the spacing between reported score locations. The sources do not establish a complete client or player-state record layout.

## Xbox 360 TU18 script and string-table exports

CraigChrist8239's Se7enSins release documents an Xbox 360 TU18 tool with support for server GSC and client CSC. Its example uses `maps/mp/gametypes/_clientids.gsc` for multiplayer and `maps/mp/gametypes_zm/_clientids.gsc` for Zombies. [Se7enSins Black Ops II Tesseract release](https://www.se7ensins.com/forums/threads/the-tesseract-for-bo2-v2-0-now-open-source.1197876/)

The companion console compiler announcement credits dtx12's PC compiler and describes converting its 16-bit and 32-bit values to big-endian for Xbox 360 and PS3. The compiler also asks for the original in-game script path, which the author describes as the name scripts use to refer to it. [Se7enSins Console GSC Compiler](https://www.se7ensins.com/forums/threads/console-gsc-compiler.1197873/)

The published runtime declarations and exporter give two ways to recognize the tool's output. [Runtime declarations](https://github.com/rheard/The-Tesseract-on-Xbox-360-for-Black-Ops-2/blob/master/db_registry.h) · [Export functions](https://github.com/rheard/The-Tesseract-on-Xbox-360-for-Black-Ops-2/blob/master/db_registry.c)

| Export | Runtime fields | Export behavior |
| --- | --- | --- |
| Script object | `ScriptParseTree` holds `name`, `len`, and `buffer` | Writes exactly `len` bytes from a non-null buffer |
| String table | `StringTable` holds column and row counts, a cell array, and `cellIndex`. Each cell has a string and a hash. | Writes the strings in row-major order using `columnCount * row + column`. The export loop omits hashes and the separate index. |

The string-table exporter writes literal commas between cell strings and a newline after each row. Its loop does not escape cell content, so commas or line breaks in a value can make the text ambiguous. [String-table exporter](https://github.com/rheard/The-Tesseract-on-Xbox-360-for-Black-Ops-2/blob/master/db_registry.c)

## Multiplayer stats schema in TU15 and TU17

CraigChrist8239's Se7enSins dump thread links two text exports of `ddl_mp/stats.ddl`, labeled TU15 and TU17. The exports annotate sizes and offsets in bits. The thread does not identify the executable hash or platform for each export. [Se7enSins dump thread](https://www.se7ensins.com/forums/threads/dumped-files.784155/) · [TU15 schema](Archives/Multiplayer-Stats-Schema-TU15.md) · [TU17 schema](Archives/Multiplayer-Stats-Schema-TU17.md)

| Schema entry | TU15 | TU17 |
| --- | --- | --- |
| Final entry of `gametypes_e` | `oneflag = 22` | `hconeflag = 23`, after `oneflag = 22` |
| `root` size in bits | `0x5FAE2` | `0x6068C` |
| `playerstatsbygametype` size in bits | `0x9386` | `0x99F0` |
| `playerstatsbymap` offset in bits | `0x11DAC` | `0x12416` |
| `optionmarkedasold` array length | 80 elements | 100 elements |

The game-type array begins at bit offset `0x8A26` in both versions. Its size grows by `0x66A` bits, the listed size of one `gametypestats_s` record. The following map-stats array starts exactly `0x66A` bits later in TU17. [TU15 schema](Archives/Multiplayer-Stats-Schema-TU15.md) · [TU17 schema](Archives/Multiplayer-Stats-Schema-TU17.md)

## GSC and asset source index

The public Managed Code List records script-level function names. For local scripts, it identifies the following math and vector groups. These are script entry points rather than native function addresses. [Managed Code List](https://nextgenupdate.com/forums/black-ops-2-gsc-mods-scripts/763318-gsc-managed-code-list-7.html)

| Purpose | Examples |
| --- | --- |
| Random integers and floats | `randomint`, `randomfloat`, `randomintrange`, `randomfloatrange` |
| Point distances | `distance`, `distance2D`, `distanceSquared`, `distance2DSquared` |
| Vector magnitude | `length`, `lengthSquared` |
| Vector operations | `vectordot`, `vectorcross`, `vectornormalize` |

### Client field builtins

The PS3 registration list in the same thread separates server GSC and client CSC. It lists read and write builtins on the GSC side for three field scopes. The listed CSC subset includes the corresponding readers and a callback setup builtin. The list records registered names and leaves their signatures unspecified. [Managed Code List](https://nextgenupdate.com/forums/black-ops-2-gsc-mods-scripts/763318-gsc-managed-code-list-7.html)

| Scope | GSC reader | GSC writer | CSC reader |
| --- | --- | --- | --- |
| General | `codegetclientfield` | `codesetclientfield` | `codegetclientfield` |
| Player state | `codegetplayerstateclientfield` | `codesetplayerstateclientfield` | `codegetplayerstateclientfield` |
| World | `codegetworldclientfield` | `codesetworldclientfield` | `codegetworldclientfield` |

Both lists include `registerclientfield` and `getclientfieldversion`. The CSC list also includes `setupclientfieldcodecallbacks` and `getserverhighestclientfieldversion`. [PS3 registration lists](https://nextgenupdate.com/forums/black-ops-2-gsc-mods-scripts/763318-gsc-managed-code-list-7.html)

The decompiled Zombies mystery-box script provides a concrete example. It registers `magicbox_glow` under `zbarrier`, with version `1000`, a one-bit field, and type `int`. The same script registers `zbarrier_show_sounds` and `zbarrier_leave_sounds` with version `9000`, also as one-bit integers. These values describe the three entries in that script. [Plutonium T6 script archive](https://github.com/plutoniummod/t6-scripts/blob/main/ZM/Core/maps/mp/zombies/_zm_magicbox.gsc)

### Additional asset leads

EternalHabit's index identifies multiplayer and Zombies references for engine methods, script inventories, effects, models, weapons, DVars, and sound names. Sign-in is required to see the individual links. Their availability and contents still need to be checked. [GSC Resources](https://nextgenupdate.com/forums/black-ops-2-gsc-mods-scripts/916615-gsc-resources.html)

### UI map and game-type string tables

A 2015 community example documents which assets the UI lookup uses for maps and modes. It selects `mp/` for multiplayer and `zm/` for Zombies, then passes the returned value through `UI_SafeTranslateString`. The column numbers below describe the published example. [Map and game-type lookup discussion](https://nextgenupdate.com/forums/black-ops-2-mods-cheats-guides/830550-cproper-way-getting-mapname-gametype.html)

| Display value | Assets | Lookup | Result column |
| --- | --- | --- | --- |
| Map name | `mp/mapsTable.csv`, `zm/mapsTable.csv` | Match `ui_mapname` in column 0 | 3 |
| Game-type name | `mp/gametypesTable.csv`, `zm/gametypesTable.csv` | Match `"0"` in column 0 and `ui_gametype` in column 1 | 2 |
