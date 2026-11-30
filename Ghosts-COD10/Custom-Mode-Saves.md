# Ghosts Custom Mode Save Offsets

Two Se7enSins posts record offsets in Ghosts custom-mode saves (CMRs). They give different locations for the game-type field, and the 2013 post explicitly says some values varied with title updates. The posts leave the exact build and file layout unspecified. Treat each column as a record of that source's observations. [2013 CMR value list](https://www.se7ensins.com/forums/threads/cmr-value-hex.1004727/) · [2014 web editor notes](https://www.se7ensins.com/forums/threads/a-web-based-cmr-editor.1177775/)

| Setting | November 2013 notes | July 2014 notes |
| --- | --- | --- |
| Game type | `0x4A` | `0x5E` |
| Score limit | — | `0x7A`–`0x7B` |
| Drop Zone package interval | — | `0xCC`–`0xCD` |
| Drop Zone switch time | — | `0xD0`–`0xD1` |

The 2013 list shows `0x00` for Free-for-All and `0x01` for Team Deathmatch. The 2014 post says its editor recalculated the checksum and leaves the algorithm and byte order unspecified. The sources do not establish whether the game-type field disagreement comes from a build change or how each post defines the start of the data. [2013 CMR value list](https://www.se7ensins.com/forums/threads/cmr-value-hex.1004727/) · [2014 web editor notes](https://www.se7ensins.com/forums/threads/a-web-based-cmr-editor.1177775/)
