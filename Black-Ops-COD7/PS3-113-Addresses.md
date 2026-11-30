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
