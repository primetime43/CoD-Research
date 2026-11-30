# CoD4 Multiplayer Map and Game-Type Identifiers

NextGenUpdate's CoD4 script collection pairs the 16 original multiplayer display names with the strings used in server map rotations. A separate asset list records their loading-screen names. For these 16 maps, the listed asset name prefixes the map ID with `loadscreen_`. [CoD4 map and game-type list](https://nextgenupdate.com/forums/call-duty-4-modern-warfare/269861-useful-gsc-scripts-c.html) · [Loading-screen inventory](https://nextgenupdate.com/forums/call-duty-4-modern-warfare/329759-cod-4-manage-codes-dvar-list.html) · [PC server configuration](https://github.com/CubeCoders/AMPTemplates/blob/main/call-of-duty4mwserver.cfg)

| Display name | Map ID | Loading-screen asset |
| --- | --- | --- |
| Ambush | `mp_convoy` | `loadscreen_mp_convoy` |
| Backlot | `mp_backlot` | `loadscreen_mp_backlot` |
| Bloc | `mp_bloc` | `loadscreen_mp_bloc` |
| Bog | `mp_bog` | `loadscreen_mp_bog` |
| Countdown | `mp_countdown` | `loadscreen_mp_countdown` |
| Crash | `mp_crash` | `loadscreen_mp_crash` |
| Crossfire | `mp_crossfire` | `loadscreen_mp_crossfire` |
| District | `mp_citystreets` | `loadscreen_mp_citystreets` |
| Downpour | `mp_farm` | `loadscreen_mp_farm` |
| Overgrown | `mp_overgrown` | `loadscreen_mp_overgrown` |
| Pipeline | `mp_pipeline` | `loadscreen_mp_pipeline` |
| Shipment | `mp_shipment` | `loadscreen_mp_shipment` |
| Showdown | `mp_showdown` | `loadscreen_mp_showdown` |
| Strike | `mp_strike` | `loadscreen_mp_strike` |
| Vacant | `mp_vacant` | `loadscreen_mp_vacant` |
| Wet Work | `mp_cargoship` | `loadscreen_mp_cargoship` |

## Additional maps in PC rotations

The PC 1.6 patch included the four Variety Map Pack maps in this table. The PC rotation also lists Winter Crash under its own map ID. These are PC references, and map availability depends on platform and release. [PC 1.6 patch notes](https://community.pcgamingwiki.com/files/file/373-call-of-duty-4-modern-warfare-windows-patch/) · [PC rotation example](https://github.com/dan2k3k4/bp-cod4/blob/master/configs/server/mapcontrol.cfg) · [Stock worldspawn entries](https://wiki.zeroy.com/index.php?title=Call_of_Duty_4:_Stock_worldspawn_settings)

| Display name | Map ID |
| --- | --- |
| Broadcast | `mp_broadcast` |
| Chinatown | `mp_carentan` |
| Creek | `mp_creek` |
| Killhouse | `mp_killhouse` |
| Winter Crash | `mp_crash_snow` |

## Game-type identifiers

The forum list gives the six strings below for `g_gametype`. The PC server example uses the same strings in `sv_mapRotation`. [CoD4 game-type list](https://nextgenupdate.com/forums/call-duty-4-modern-warfare/269861-useful-gsc-scripts-c.html) · [PC server configuration](https://github.com/CubeCoders/AMPTemplates/blob/main/call-of-duty4mwserver.cfg)

| Display name | Game-type ID |
| --- | --- |
| Domination | `dom` |
| Free-for-All | `dm` |
| Headquarters | `koth` |
| Sabotage | `sab` |
| Search and Destroy | `sd` |
| Team Deathmatch | `war` |
