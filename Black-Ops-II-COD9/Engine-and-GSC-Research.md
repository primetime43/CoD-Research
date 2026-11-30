# Black Ops II Engine and GSC Research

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

## PS3 compiled GSC in title update 1.02

BuC-ShoTz identified precompiled scripts in a PS3 `patch_mp.ff` and credited aerosol94 for a proposed header. The example is `common_scripts/utility.gsc`. The proposed magic is `80 47 53 43 0D 0A 00 06`. The posted layout then describes a tentative hash, program section offsets and lengths, a script-name offset, and string counts. Those field names were reverse-engineering hypotheses. The post specifically limits the observation to PS3. [Black Ops 2 GSC Info](https://nextgenupdate.com/forums/black-ops-2-mods-cheats-guides/603929-black-ops-2-gsc-info.html)

The public hex view shows the script path as a null-terminated string starting at `0x0027A920` in the displayed view. The excerpt does not establish that coordinate as a raw offset in a compressed FastFile. The separate example script download requires sign-in. See [FastFiles](FastFiles.md) for the existing platform references.

## GSC and asset source index

EternalHabit's index identifies multiplayer and Zombies references for engine methods, script inventories, effects, models, weapons, DVars, and sound names. Sign-in is required to see the individual links. Their availability and contents still need to be checked. [GSC Resources](https://nextgenupdate.com/forums/black-ops-2-gsc-mods-scripts/916615-gsc-resources.html)
