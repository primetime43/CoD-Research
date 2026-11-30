# PS3 1.13 Addresses

iNDMx's June 24, 2014 collection lists locations for multiplayer and Zombies separately. The thread credits several contributors, including primetime43 for stats and SC58 for functions and FPS offsets. Values below are community-reported. Match the game mode and executable before using the labels to annotate a binary. [NextGenUpdate collection](https://nextgenupdate.com/forums/black-ops-mods-patches-tutorials/743202-113-black-ops-offsets-addresses-collection.html)

## Multiplayer

| Label | Reported address or size |
| --- | --- |
| Client array base | `0x013950C8` |
| Client entry size | `0x2A38` bytes |
| Profile name | `0x02000934` |
| Class names, slots 1–5 | `0x01C3896F` |
| Class names, slots 6–10 | `0x01C43CF4` |
| CoD Points | `0x020942D1` |
| Time played | `0x02094731` |
| Prestige | `0x020946DD` |
| Kills | `0x02094429` |
| Deaths | `0x020942F5` |
| Headshots | `0x0209440D` |
| `R_AddCmdDrawText` | `0x007538E8` |
| `R_AddCmdDrawTextWithPopInEffects` | `0x00753B78` |

A second 1.13 multiplayer collection uses the same client base and stride in its position-reading example. It reads a three-component float vector at client-relative `0x24`, `0x28`, and `0x2C`. The post also lists `0x012AB290` as a multiplayer entity-array location. Keep that separate from the client array at `0x013950C8`. [Updated multiplayer collection](https://nextgenupdate.com/forums/black-ops-mods-patches-tutorials/785751-113-black-ops-1-multiplayer-offsetsaddresses-scripts-etc-collection-updated-2.html)

### Multiplayer model, HUD, and DVar symbols

A later page of the 1.13 community thread credits SC58 with these multiplayer addresses. The post leaves the region and executable hash unspecified. The same thread identifies different model and string lookups under Zombies. [NextGenUpdate 1.13 symbol lists](https://nextgenupdate.com/forums/black-ops-mods-patches-tutorials/745898-bo1-offsetsaddresses-scripts-thread-113a-6.html)

| Multiplayer symbol | Reported address |
| --- | --- |
| `G_LocalizedStringIndex` | `0x00370638` |
| `G_MaterialIndex` | `0x003705D0` |
| `G_ModelIndex` | `0x0036FFA0` |
| `G_SetModel` | `0x003701D8` |
| `HudElem_Alloc` | `0x00370238` |
| `Dvar_GetBool` | `0x004C4FF0` |
| `Dvar_GetString` | `0x004C7370` |

The multiplayer declaration for `HudElem_Alloc` lists client and team numbers as its two arguments. The localized-string and material lookup addresses are each `0x6BA98` higher than their reported Zombies counterparts. The shared difference describes those two symbols.

## Zombies

The Zombies table gives a per-client stride of `0x1D30`. The in-game fields below are addresses as printed in the post.

| Label | Address |
| --- | --- |
| In-game name | `0x011008B8` |
| Score or money | `0x0110090C` |
| Kills | `0x01100910` |
| Downs | `0x01100928` |
| Revives | `0x0110092C` |
| Headshots | `0x01100930` |
| `G_LocalizedStringIndex` | `0x00304BA0` |
| `G_MaterialIndex` | `0x00304B38` |
| `Dvar_GetBool` | `0x00452280` |
| `G_ModelIndex` | `0x00305650` |
| `G_SpawnEntitiesFromString` | `0x002FD9C8` |
| `G_Spawn` | `0x003066E0` |
| `SP_script_model` | `0x002DDFF8` |
| FPS text position | `0x00827950` |
| FPS text size | `0x0082794C` |

## Zombies Console source cross-check

primetime43's 2015 release has a public source repository. The HUD source uses the same `G_LocalizedStringIndex` address, `0x00304BA0`, as the Zombies forum table above. The tool source supplies more detail about the HUD pool and DVar reader. Its source files give no executable hash, so the matching function address is a lead for identifying the build. [Original release](https://nextgenupdate.com/forums/black-ops-mods-patches-tutorials/831265-release-black-ops-1-zombie-console-1.html) · [Source repository](https://github.com/primetime43/Playstation-3-Tools/tree/master/Black%20Ops%201%20Zombie%20Console)

### HUD element pool

The tool uses `0x00EE7B84` as the pool base and `0x84` bytes as the entry stride. Its type byte is at `+0x6E`, so the first entry's type address is `0x00EE7BF2`. That is the same address listed under `G_Hudelem` in the forum collection. The match suggests the forum label may refer to a field within the first entry. [HUD source](https://github.com/primetime43/Playstation-3-Tools/blob/master/Black%20Ops%201%20Zombie%20Console/Hudelements.cs) · [Forum symbol table](https://nextgenupdate.com/forums/black-ops-mods-patches-tutorials/743202-113-black-ops-offsets-addresses-collection.html)

| Field | Entry-relative offset | Representation in the source |
| --- | --- | --- |
| Position | `0x00`, `0x04`, `0x08` | X and Y are written as 32-bit floats. Z is declared. |
| Font scale | `0x0C` | 32-bit float |
| Color | `0x18` | Four bytes in RGBA order |
| Glow color | `0x44` | Four bytes in RGBA order |
| Width and height | `0x54`, `0x56` | 16-bit values |
| Localized text index | `0x60` | 16-bit value |
| Type and font | `0x6E`, `0x6F` | One byte each |
| Origin and screen alignment | `0x70`, `0x71` | One byte each |
| Material index | `0x72` | One byte in the shader example |
| Client number | `0x78` | 32-bit value |

The declaration gives the same offsets to several pairs of labels, including `entNum` and `color` at `0x18`. The table describes fields used by the published helpers and keeps those overlapping labels as a reason to verify the structure against the binary.

### DVar pointer table

The reader traverses four-byte pointers from `0x01450864` up to the exclusive bound `0x014532E8`, a maximum of 2,721 entries. Relative to each pointed-to DVar record, it follows a name pointer at `+0x00`, reads a type discriminator at `+0x10`, and reads one 32-bit value at `+0x18`. The single-word read limits what the tool establishes about the full representation of vectors and 64-bit values. [DVar reader source](https://github.com/primetime43/Playstation-3-Tools/blob/master/Black%20Ops%201%20Zombie%20Console/DiscoverDvarInfo.cs)

| Discriminator | Tool label |
| --- | --- |
| 0 | Boolean |
| 1–4 | Float or float vectors of 2–4 components |
| 5 | Integer |
| 6 | Enum |
| 7 | String |
| 8 | Color |
| 9 | 64-bit integer |
| 10–11 | Linear RGB color and XYZ color, respectively |
