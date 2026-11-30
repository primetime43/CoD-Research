# PS3 Runtime Layouts for 1.14 through 1.16

The 1.14 collection labels the client array `Playerstate`. S63's 1.16 collection calls the same reported location `G_Client`. Both posts give the same bases and strides for the client and entity arrays. These are reported runtime observations. Neither thread establishes the internal type of every field. [1.14 addresses and structures](https://nextgenupdate.com/forums/ghosts-mods-cheats-glitches/749813-114cc-addresses-offsets-scripts-assets-4.html) · [1.16 addresses and structures](https://nextgenupdate.com/forums/ghosts-mods-cheats-glitches/901435-ghosts-offsets-addresses-collection-116updating.html)

## Array layout

For these two examples, an entry's address is the reported base plus the zero-based index multiplied by the stride.

| Array | Reported base | Reported stride |
| --- | --- | --- |
| Player state or client | `0x00F44980` | `0x3700` |
| `G_Entity` | `0x00E04980` | `0x280` |

Mango_Knife's larger 1.14 thread also reports a client interval of `0x3700` and an entity interval of `0x280`. This provides another source for the stride distinction. The same thread's function table lists `CL_GetKeyBindingInternal` at `0x0018B56C` and `ClientEndFrame` at `0x00229EB0` for the 1.14 context. [1.14 address thread](https://nextgenupdate.com/forums/ghosts-mods-cheats-glitches/711738-call-duty-ghosts-addresses-thread-114a-28.html)

## Fields reported in both threads

Offsets are measured from the start of a single array entry. The 1.14 source calls entity offset `0x1A8` an Int32 health field. The 1.16 collection labels its example at the same offset by its gameplay effect.

| Array | Field | 1.14 offset | 1.16 offset |
| --- | --- | --- | --- |
| Client | Name | `0x309C` | `0x309C` |
| Client | Score | `0x3150` | `0x3150` |
| Client | Kills | `0x3153` | `0x3153` |
| Client | Deaths | `0x3155` | `0x3155` |
| Client | Assists | `0x3157` | `0x3157` |
| Client | Team | `0x3063` | `0x3063` |
| Entity | Origin | `0x138` | `0x138` |
| Entity | Angles | `0x144` | `0x144` |
| Entity | Model | `0x171` | `0x171` |
| Entity | Health-related field | `0x1A8` | `0x1A8` |

## Different access widths in the ammo examples

The 1.14 post lists four-byte accesses. The 1.16 examples use two bytes at an offset two bytes higher in each case. On a big-endian PS3, that pattern is consistent with accessing the low half of the same four-byte slot. Treat it as a hypothesis until the two builds can be compared directly.

| Field | 1.14 offset | 1.16 offset |
| --- | --- | --- |
| Primary ammo | `0x558` | `0x55A` |
| Secondary ammo | `0x568` | `0x56A` |
| Lethal ammo | `0x538` | `0x53A` |
| Tactical ammo | `0x548` | `0x54A` |

## Selected 1.14 HUD and entity symbols

Mango_Knife's 1.14 collection lists these symbols in its general address table. The thread also has a separate single-player section with other values. [Ghosts 1.14 address thread](https://nextgenupdate.com/forums/ghosts-mods-cheats-glitches/711738-call-duty-ghosts-addresses-thread-114a.html)

| Symbol or source label | Address |
| --- | --- |
| HUD element pool (`ELEM`) | `0x00D87D88` |
| `G_LocalizedStringIndex` | `0x00034438` |
| `SetClientViewAngles` | `0x002313F0` |
| `SV_LinkEntity` | `0x0032BF40` |
| `SV_UnlinkEntity` | `0x0032BEC0` |
| `SV_SetBrushModel` | `0x004CF2BC` |
| `SP_Script_Model` | `0x002861C0` |
| `G_Spawn` | `0x00290908` |
| `G_SetModel` | `0x0028F4FC` |

The reported `SetClientViewAngles` address moved by `0x60` between the 1.14 and 1.16 tables, while the client and entity bases listed above stayed the same in the two reports.

An older 1.07 community library names HUD helpers for movement, fading, font-scale changes, typewriter effects, and glow. Its public post supplies helper names such as `MoveOverTime`, `ChangeFontScaleOverTime`, and `SetGlowText`. The library and examples require sign-in. [Ghosts Multi-Use Library 1.07](https://nextgenupdate.com/forums/ghosts-mods-cheats-glitches/716658-release-ghosts-multi-use-library-107a-3.html)

## HUD and localization references in 1.15

The 1.15 addresses thread credits OLDSCHOOLMODZ for a PS3 HUD example. The comparison below pairs those reported locations with the 1.16 references. The examples leave the executable hash and region unspecified. [1.15 HUD example](https://nextgenupdate.com/forums/ghosts-mods-cheats-glitches/755402-115-addressesscripts-thread-2.html) · [1.16 addresses](https://nextgenupdate.com/forums/ghosts-mods-cheats-glitches/786799-ghosts-addresses-c-stuff-116a.html)

| Reported label | 1.15 | 1.16 |
| --- | --- | --- |
| HUD element pool | `0x00D88208` | `0x00D87C88` |
| `level_locals_t` | `0x00DB6284` | `0x00DB5D04` |
| `G_LocalizedStringIndex` | `0x00034448` | `0x00034348` |
| `G_MaterialIndex` | `0x00032434` | `0x00032334` |
| FPS display label | `0x0036D978` | `0x0036DB00` |

From 1.15 to 1.16 the two reported data locations move down by `0x580`, and the localized string and material functions move down by `0x100`. The FPS address moves up by `0x188`. These values describe the listed entries.

## Selected 1.16 symbols

| Symbol | Address |
| --- | --- |
| `SetClientViewAngles` | `0x00231450` |
| `R_RegisterDvars` | `0x00457070` |
| `scrVmPub_t` | `0x013C3140` |
| `G_FindConfigstringIndex` | `0x000321D0` |
| `G_MaterialIndex` | `0x00032334` |
| `G_CallSpawnEntity` | `0x0028AB00` |
| `G_GetWeaponIndexForName` | `0x00294D34` |

### Script VM value and field access

S63's 1.16 list gives separate entry points to retrieve script arguments and push values. Its field-access list distinguishes generic, entity, and object fields. These are reported native symbols. The post leaves their signatures and the full VM layout unspecified. [NextGenUpdate 1.16 script VM symbols](https://nextgenupdate.com/forums/ghosts-mods-cheats-glitches/901435-ghosts-offsets-addresses-collection-116updating-1.html)

| Value | Getter and address | Push function and address |
| --- | --- | --- |
| Integer | `Scr_GetInt` `0x002E7328` | `Scr_AddInt` `0x002E8AE8` |
| Float | `Scr_GetFloat` `0x002E75F0` | `Scr_AddFloat` `0x002E8BE4` |
| String | `Scr_GetString` `0x002E7A74` | `Scr_AddString` `0x002E91EC` |
| Constant string | `Scr_GetConstString` `0x002E773C` | `Scr_AddConstString` `0x002E93FC` |
| Vector | `Scr_GetVector` `0x002E7F4C` | `Scr_AddVector` `0x002E952C` |

The post lists `Scr_GetNumParam` at `0x002E89DC`, `Scr_GetGenericField` at `0x0028B1F8`, `Scr_GetEntityField` at `0x0028B3EC`, and `Scr_GetObjectField` at `0x0028B508`. Its array examples distinguish retrieving an object array (`Scr_GetObjectArray` at `0x002E8414`) from reading an array's size (`GetArraySize` at `0x002DCF84`). [NextGenUpdate 1.16 script VM symbols](https://nextgenupdate.com/forums/ghosts-mods-cheats-glitches/901435-ghosts-offsets-addresses-collection-116updating-1.html)

### Typed DVar reads

The 1.16 helpers call the function labeled `Dvar_FindVar` at `0x0050A63C` with a name string. The examples use the returned record address and start reading its value at `+0x0C`. Their interpretations of that same location depend on the type. The helpers leave the rest of the record layout unspecified. [NextGenUpdate 1.16 DVar helpers](https://nextgenupdate.com/forums/ghosts-mods-cheats-glitches/901435-ghosts-offsets-addresses-collection-116updating-1.html)

| Type | Read shown at `+0x0C` |
| --- | --- |
| Boolean | One byte converted to Boolean |
| Integer | One signed 32-bit value |
| Float | One 32-bit float |
| Vector | Consecutive 32-bit floats, with a caller-supplied count |
| String | A 32-bit pointer followed to the string |

### HUD element records in 1.16

The 1.16 collections by S63 and Advancer report the HUD pool at `0x00D87C88` and the localized-string lookup at `0x00034348`. S63's helpers index the pool with a stride of `0xB8` and describe the following entry-relative fields. The published declarations and accesses are community observations. [S63's 1.16 HUD declaration](https://nextgenupdate.com/forums/ghosts-mods-cheats-glitches/901435-ghosts-offsets-addresses-collection-116updating.html) · [Advancer's 1.16 address table](https://nextgenupdate.com/forums/ghosts-mods-cheats-glitches/786799-ghosts-addresses-c-stuff-116a.html)

| Field or source label | Offset |
| --- | --- |
| Type | `0x00` |
| X, Y, Z | `0x04`, `0x08`, `0x0C` |
| Target entity | `0x10` |
| Font scale | `0x14` |
| Font | `0x24` |
| Origin and screen alignment | `0x28`, `0x2C` |
| Color and previous color | `0x30`, `0x34` |
| Label and text index | `0x40`, `0x42` |
| Width and height | `0x44`, `0x48` |
| Material index | `0x4C` |
| Previous X and Y | `0x60`, `0x64` |
| Move start time and duration | `0x70`, `0x74` |
| Value and sort | `0x80`, `0x88` |
| Glow color | `0x8C` |
| Sound ID | `0xA0` |
| Flags and client | `0xA4`, `0xA8` |

The text helper uses a 16-bit localized text index, 32-bit floats for X, Y, and font scale, and four RGBA bytes for each of the color and glow-color fields. Its timing helper reads a 32-bit value at `level_locals_t + 0x540`, with `level_locals_t` reported as `0x00DB5D04` in 1.16. [1.16 HUD helpers](https://nextgenupdate.com/forums/ghosts-mods-cheats-glitches/901435-ghosts-offsets-addresses-collection-116updating.html)

The 1.16 pool base is `0x100` lower than the 1.14 base reported above. The localized-string function is `0xF0` lower in the 1.16 reports. These differences are specific to the two symbols.

The separate 1.13 tutorial offers earlier context on finding the entity and client arrays. Its screenshots require sign-in. [Ghosts Tutorial Collection](https://nextgenupdate.com/forums/ghosts-mods-cheats-glitches/744058-tutorial-collection-ghosts.html)

## Soldier and class fields in 1.13 and 1.14

Mango_Knife's opening post labels its table 1.14. A quoted earlier revision on page 46 still labels its table 1.13. Both give a soldier stride of `0x564` and a class stride of `0x80` for the class fields. The soldier-name row below uses the soldier stride. These are reported profile locations. [1.14 opening post](https://nextgenupdate.com/forums/ghosts-mods-cheats-glitches/711738-call-duty-ghosts-addresses-thread-114a.html) · [Quoted 1.13 revision](https://nextgenupdate.com/forums/ghosts-mods-cheats-glitches/711738-call-duty-ghosts-addresses-thread-114a-46.html)

| Field for first soldier or first class | 1.13 address | 1.14 address |
| --- | --- | --- |
| Soldier name | `0x017AE8B9` | `0x0179EDB9` |
| Class name | `0x017AE5BB` | `0x0179EABB` |
| Primary weapon field | `0x017AE5D6` | `0x0179EAD6` |
| Secondary weapon field | `0x017AE5E4` | `0x0179EAE4` |

All four 1.14 locations are `0xFB00` lower than the corresponding 1.13 locations. Within class 1, the primary and secondary fields sit `0x1B` and `0x29` bytes after the class-name location in both tables. Those observations establish the spacing within these reported groups and leave the rest of the profile layout unconfirmed.
