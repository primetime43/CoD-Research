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

## PS3 compiled GSC in title update 1.02

BuC-ShoTz identified precompiled scripts in a PS3 `patch_mp.ff` and credited aerosol94 for a proposed header. The example is `common_scripts/utility.gsc`. The proposed magic is `80 47 53 43 0D 0A 00 06`. The posted layout then describes a tentative hash, program section offsets and lengths, a script-name offset, and string counts. Those field names were reverse-engineering hypotheses. The post specifically limits the observation to PS3. [Black Ops 2 GSC Info](https://nextgenupdate.com/forums/black-ops-2-mods-cheats-guides/603929-black-ops-2-gsc-info.html)

The example script download requires sign-in. See [FastFiles](FastFiles.md) for the existing platform references.

xensik's gsc-tool describes T6 compiled scripts as a single script-object buffer. Its filename convention uses `.gsc` for server scripts and `.csc` for client scripts. Its compiler and decompiler support T6 on PC, PS3, Xbox 360, and Wii U. This gives a public implementation to compare with the 2012 header proposal for a matching game sample. [gsc-tool formats and supported platforms](https://github.com/xensik/gsc-tool#file-format)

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
