# Multiplayer Maps, Playlists, and Scripts

## Title update 1.24

DesiqnzHD's February 2015 post lists 12 playlist locations and 16 map records. The table labels describe the author's observations. The post gives no executable hash, region, or explicit platform for this table. These are community-reported addresses. [MW3 1.24 Playlist & Map Offsets](https://nextgenupdate.com/forums/modern-warfare-3-mods-patches-tutorials/798516-mw3-124-playlist-map-offsets.html)

| Playlist | Address |
| --- | --- |
| Team Deathmatch | `0x01893F8C` |
| Kill Confirmed | `0x01894108` |
| Free-for-All | `0x01894284` |
| Domination | `0x01894400` |
| Ground War | `0x0189457C` |
| Demolition | `0x018946F8` |
| Sabotage | `0x01894874` |
| Headquarters Pro | `0x018949F0` |
| Search and Destroy | `0x01894B6C` |
| Capture the Flag | `0x01894CE8` |
| Team Defender | `0x01894FE0` |
| Mercenary | `0x0189515C` |

The listed playlist positions fall on `0x17C`-byte intervals when sorted by address. The jump between Capture the Flag and Team Defender spans two intervals. The intervening slot is unidentified in the post.

| Map | Map location | Preview | Description |
| --- | --- | --- | --- |
| Seatown | `0x01810735` | `0x018109E5` | `0x01810A6E` |
| Dome | `0x018111AD` | `0x0181145D` | `0x018114E6` |
| Arkaden | `0x01811C25` | `0x01811ED5` | `0x01811F5E` |
| Bakaara | `0x0181269D` | `0x0181294D` | `0x018129D6` |
| Resistance | `0x01813115` | `0x018133C5` | `0x0181344E` |
| Downturn | `0x01813B8D` | `0x01813E3D` | `0x01813EC6` |
| Bootleg | `0x01814605` | `0x018148B5` | `0x0181493E` |
| Carbon | `0x0181507D` | `0x0181532D` | `0x018153B6` |
| Hardhat | `0x01815AF5` | `0x01815DA5` | `0x01815E2E` |
| Lockdown | `0x0181656D` | `0x0181681D` | `0x018168A6` |
| Village | `0x01816FE5` | `0x01817295` | `0x0181731E` |
| Fallen | `0x01817A5D` | `0x01817D0D` | `0x01817D96` |
| Outpost | `0x018184D5` | `0x01818785` | `0x0181880E` |
| Interchange | `0x01818F4D` | `0x018191FD` | `0x01819286` |
| Underground | `0x018199C5` | `0x01819C75` | `0x01819CFE` |
| Mission | `0x0181A43D` | `0x0181A6ED` | `0x0181A776` |

Within the reported series, the map locations are `0xA78` bytes apart. Relative to each map location, the preview is at `+0x2B0` and the description at `+0x339`. These distances are derived from the listed addresses.

## Early multiplayer GSC inventory

DEREKTROTTER's November 2011 thread publicly lists script paths, including the examples below. The post does not identify a title update for the extraction. Some game-type scripts may appear in the files without having been exposed as selectable modes in that build. The archive link requires sign-in. [MW3: All GSC Files Extracted](https://nextgenupdate.com/forums/call-duty-modern-warfare-3/483105-mw3-all-gsc-files-extracted-2.html)

| Directory | Example filenames |
| --- | --- |
| `common_scripts/` | `utility.gsc`, `_createfx.gsc`, `_dynamic_world.gsc` |
| `maps/mp/` | `_audio.gsc`, `_matchdata.gsc`, `_scoreboard.gsc` |
| `maps/mp/gametypes/` | `_callbacksetup.gsc`, `_hostmigration.gsc`, `_hud.gsc`, `_rank.gsc`, `_spawnlogic.gsc` |
| `maps/mp/gametypes/` | `conf.gsc`, `dm.gsc`, `dom.gsc`, `infect.gsc`, `sd.gsc`, `war.gsc` |
| `maps/mp/killstreaks/` | `_killstreaks.gsc`, `_perkstreaks.gsc`, `_uav.gsc` |
| `maps/mp/perks/` | `_perkfunctions.gsc`, `_perks.gsc` |

For extracted compiled scripts, xensik's gsc-tool recognizes IW5 on PC, PS3, and Xbox 360. Its documentation distinguishes a ZoneTool pair of `.cgsc` bytecode and a decompressed `.cgsc.stack` from its own `.gscbin` container, which includes both bytecode and stack data. The tool's `.gscbin` length fields use little-endian encoding on PS3 and Xbox 360. [gsc-tool supported formats](https://github.com/xensik/gsc-tool#file-format)
