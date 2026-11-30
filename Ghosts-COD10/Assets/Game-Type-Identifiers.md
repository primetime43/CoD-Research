# Ghosts Game Type Identifiers

BaSs_HaXoR's December 2013 debugger notes record internal mode strings. The 1.14 community lookup supplies display labels for many of them. The decompiled `maps/mp/_events.gsc` independently shows how 19 of the strings select columns in `mp/xp_event_table.csv`. These numbers describe that script's CSV column indexes. Display labels marked with a dash are unconfirmed here. [Debugger notes](https://nextgenupdate.com/forums/call-duty-ghosts/704107-cod-ghosts-game-modes-maps-come.html) · [1.14 mode lookup](https://nextgenupdate.com/forums/ghosts-mods-cheats-glitches/711738-call-duty-ghosts-addresses-thread-114a-5.html) · [IW6 event script](https://git.alterware.dev/alterware/iw6-scripts/src/branch/master/maps/mp/_events.gsc)

| Internal identifier | Display label | XP table column |
| --- | --- | --- |
| `dm` | Free-for-All | 3 |
| `war` | Team Deathmatch | 4 |
| `sd` | Search and Destroy | 5 |
| `dom` | Domination | 6 |
| `conf` | Kill Confirmed | 7 |
| `sr` | Search and Rescue | 8 |
| `bnty` | — | 9 |
| `grind` | Grind | 10 |
| `blitz` | Blitz | 11 |
| `cranked` | Cranked | 12 |
| `infect` | Infected | 13 |
| `sotf` | Hunted | 14 |
| `sotf_ffa` | Hunted FFA | 15 |
| `horde` | Safeguard | 16 |
| `mugger` | — | 17 |
| `aliens` | — | 18 |
| `gun` | Gun Game | 19 |
| `grnd` | — | 20 |
| `siege` | — | 21 |

The script takes the mode from `level.gametype`, falling back to `g_gametype` when the level value is undefined. It reads the event key from column 0 of each row and the corresponding score from the mode's column. In particular, `grind` and `grnd` use distinct columns. The column mapping establishes script references and leaves playlist availability unspecified. [IW6 event script](https://git.alterware.dev/alterware/iw6-scripts/src/branch/master/maps/mp/_events.gsc)
