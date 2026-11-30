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

The map IDs come from a February 2012 transcription of `mp/basemaps.arena`. That listing also associates each map with localized `longname` and `description` keys, a `mapimage` preview asset, and a `gametype` list. For example, Arkaden uses `MPUI_ARKADEN` and `preview_mp_plaza2`. The arena listing supplies the names alongside the separately reported 1.24 addresses. [MW3 arena transcription](https://nextgenupdate.com/forums/call-duty-modern-warfare-3/521322-first-mw3-gsc-found-mpbasemapsarena.html)

| Map | Internal map ID | Map location | Preview | Description |
| --- | --- | --- | --- | --- |
| Seatown | `mp_seatown` | `0x01810735` | `0x018109E5` | `0x01810A6E` |
| Dome | `mp_dome` | `0x018111AD` | `0x0181145D` | `0x018114E6` |
| Arkaden | `mp_plaza2` | `0x01811C25` | `0x01811ED5` | `0x01811F5E` |
| Bakaara | `mp_mogadishu` | `0x0181269D` | `0x0181294D` | `0x018129D6` |
| Resistance | `mp_paris` | `0x01813115` | `0x018133C5` | `0x0181344E` |
| Downturn | `mp_exchange` | `0x01813B8D` | `0x01813E3D` | `0x01813EC6` |
| Bootleg | `mp_bootleg` | `0x01814605` | `0x018148B5` | `0x0181493E` |
| Carbon | `mp_carbon` | `0x0181507D` | `0x0181532D` | `0x018153B6` |
| Hardhat | `mp_hardhat` | `0x01815AF5` | `0x01815DA5` | `0x01815E2E` |
| Lockdown | `mp_alpha` | `0x0181656D` | `0x0181681D` | `0x018168A6` |
| Village | `mp_village` | `0x01816FE5` | `0x01817295` | `0x0181731E` |
| Fallen | `mp_lambeth` | `0x01817A5D` | `0x01817D0D` | `0x01817D96` |
| Outpost | `mp_radar` | `0x018184D5` | `0x01818785` | `0x0181880E` |
| Interchange | `mp_interchange` | `0x01818F4D` | `0x018191FD` | `0x01819286` |
| Underground | `mp_underground` | `0x018199C5` | `0x01819C75` | `0x01819CFE` |
| Mission | `mp_bravo` | `0x0181A43D` | `0x0181A6ED` | `0x0181A776` |

Within the reported series, the map locations are `0xA78` bytes apart. Relative to each map location, the preview is at `+0x2B0` and the description at `+0x339`. These distances are derived from the listed addresses.

## Downloadable map identifiers

Two May 2012 Se7enSins posts record early map names. iHc James lists three strings that match later entries in the IW5 map-vote script. An Xbox 360-tagged post by coder records three additional stems under both Survival and Multiplayer. Xbox Wire identifies the five maps in Collection 4 for Xbox 360 on September 6, 2012. The released identifiers below come from the IW5 map-vote configuration. [Early DLC names](https://www.se7ensins.com/forums/threads/unreleased-dlc-map-names.716319/) · [Xbox 360 preview stems](https://www.se7ensins.com/forums/threads/unreleased-map-names-description-so-mp.721749/) · [IW5 map-vote configuration](https://github.com/bblack16/plutonium-waypoints/blob/main/iw5/scripts/bb_settings.gsc) · [Xbox Wire Collection 4 announcement](https://news.xbox.com/en-us/2012/09/06/cod-mw3-collection-4-final-assault/)

| Display name | Released map ID | Forum string |
| --- | --- | --- |
| Boardwalk | `mp_boardwalk` | `mp_boardwalk` |
| Decommission | `mp_shipbreaker` | `shipbreaker` |
| Gulch | `mp_moab` | `mp_moab` |
| Offshore | `mp_roughneck` | `roughneck` |
| Parish | `mp_nola` | `mp_nola` |
| Terminal | `mp_terminal_cls` | `terminal` |

Terminal is outside the five-map Collection 4 list. The posts also mention `mp_theater`, `mp_super8`, and `burn`. Those strings remain unmatched in the cited release references. [Early DLC names](https://www.se7ensins.com/forums/threads/unreleased-dlc-map-names.716319/) · [Xbox 360 preview stems](https://www.se7ensins.com/forums/threads/unreleased-map-names-description-so-mp.721749/) · [Xbox Wire Collection 4 announcement](https://news.xbox.com/en-us/2012/09/06/cod-mw3-collection-4-final-assault/)

## Per-map model identifiers

A separate community inventory groups model asset names by map. These samples show the spelling used in the inventory. The lists describe asset names and leave placement and build coverage unspecified. [All Models for MW3 Multiplayer (By Map)](https://nextgenupdate.com/forums/modern-warfare-3-mods-patches-tutorials/688443-all-models-mw3-multiplayer-map-1.html)

| Map ID | Example model asset names |
| --- | --- |
| `mp_dome` | `accessories_windsock_large`, `oil_pump_jack01`, `machinery_windmill` |
| `mp_exchange` | `berlin_traffic_signal_2x_01_green_on`, `vehicle_taxi_yellow_destructible_dusty`, `prop_photocopier_destructible_02` |
| `mp_hardhat` | `machinery_generator` |

The inventory includes `com_bomb_objective` and `com_laptop_2_open` under all three map IDs above.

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
