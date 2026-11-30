# Multiplayer and Zombies Map Identifiers

TheModedHacker's June 2014 NextGenUpdate post lists multiplayer and Zombies map names from a 1.18 dump. The multiplayer table below uses display names from the Plutonium T6 server configuration linked by the project's setup guide. The 31 multiplayer identifiers and the six main Zombies identifiers agree across those sources. [NextGenUpdate 1.18 map list](https://nextgenupdate.com/forums/black-ops-2-mods-cheats-guides/740556-bo2118-dvars-zombies-map-names-mp-maps-names.html) · [Plutonium server guide](https://plutonium.pw/docs/server/t6/setting-up-a-server/)

## Zombies map IDs

| Display name | Map ID |
| --- | --- |
| Buried | `zm_buried` |
| Die Rise | `zm_highrise` |
| Mob of the Dead | `zm_prison` |
| Nuketown Zombies | `zm_nuked` |
| Origins | `zm_tomb` |
| TranZit | `zm_transit` |

### Zombies model identifiers

The same 1.18 thread credits Kizza09 with a model inventory for four Zombies maps. These examples retain the spellings in that post. The inventory records models under each map and leaves placement and sharing between maps unspecified. [Zombies model inventory](https://nextgenupdate.com/forums/black-ops-2-mods-cheats-guides/740556-bo2118-dvars-zombies-map-names-mp-maps-names.html)

| Map | Examples |
| --- | --- |
| Buried | `p6_zm_bu_saloon_door`, `p6_zm_bu_guillotine`, `p6_zm_bu_gallows`, `p6_zm_bu_hedge_gate`, `p6_zm_vending_vultureaid`, `c_zom_buried_sloth_fb` |
| Die Rise | `p6_zm_hr_elevator_indicator`, `p6_anim_zm_hr_elevator_freigt`, `p6_anim_zm_hr_elevator_common`, `p6_zm_hr_lion_statue`, `p6_anim_zm_buildable_tramplesteam`, `c_zom_leaper_body` |
| Mob of the Dead | `p6_anim_zm_al_magic_box`, `veh_t6_dlc_zombie_plane_whole`, `p6_zm_al_gondola`, `p6_zm_al_electric_chair`, `p6_zm_vending_electric_cherry_on`, `p6_zm_al_skull_afterlife` |
| TranZit | `p6_zm_bank_vault_floor_hatch`, `p6_zm_door_security_depot`, `veh_t6_civ_bus_zombie`, `p6_anim_zm_bus_driver`, `zombie_vending_tombstone_on`, `c_zom_screecher_fb` |

Mob of the Dead has its own mystery-box model in the inventory. The three other entries list `p6_anim_zm_magic_box` and `p6_anim_zm_magic_box_fake`. The decompiled Electric Cherry script also confirms the Mob of the Dead vending model and shows a separate `p6_zm_vending_electric_cherry_off` model used before power comes on. [T6 Electric Cherry script](https://github.com/plutoniummod/t6-scripts/blob/main/ZM/Core/maps/mp/zombies/_zm_perk_electric_cherry.gsc)

### Shared maps and mode presets

The Plutonium Zombies configuration pairs map IDs with game-settings files. It uses `zm_transit` for TranZit, Farm, Town, and Bus Depot. The map ID alone leaves the exact game mode and starting area ambiguous. The same configuration lists `zm_transit_dr` separately for Diner Turned. These filenames come from the Plutonium examples. [Zombies server configuration](https://github.com/xerxes-at/T6ServerConfigs/blob/master/localappdata/Plutonium/storage/t6/dedicated_zm.cfg)

| Mode or location | Map ID | Settings file |
| --- | --- | --- |
| TranZit | `zm_transit` | `zm_classic_transit.cfg` |
| Farm Survival | `zm_transit` | `zm_standard_farm.cfg` |
| Town Survival | `zm_transit` | `zm_standard_town.cfg` |
| Bus Depot Survival | `zm_transit` | `zm_standard_transit.cfg` |
| Farm Grief | `zm_transit` | `zm_grief_farm.cfg` |
| Town Grief | `zm_transit` | `zm_grief_town.cfg` |
| Bus Depot Grief | `zm_transit` | `zm_grief_transit.cfg` |
| Diner Turned | `zm_transit_dr` | `zm_cleansed_diner.cfg` |
| Cell Block Grief | `zm_prison` | `zm_grief_cellblock.cfg` |
| Buried Grief | `zm_buried` | `zm_grief_street.cfg` |
| Buried Turned | `zm_buried` | `zm_cleansed_street.cfg` |

## Multiplayer map IDs

The shipped-name table below follows the names in the linked Plutonium configuration. For example, `mp_concert` appears as Encore there and as “CORE” in the forum list. [Multiplayer server configuration](https://github.com/xerxes-at/T6ServerConfigs/blob/master/localappdata/Plutonium/storage/t6/dedicated.cfg)

| Display name | Map ID |
| --- | --- |
| Aftermath | `mp_la` |
| Cargo | `mp_dockside` |
| Carrier | `mp_carrier` |
| Cove | `mp_castaway` |
| Detour | `mp_bridge` |
| Dig | `mp_dig` |
| Downhill | `mp_downhill` |
| Drone | `mp_drone` |
| Encore | `mp_concert` |
| Express | `mp_express` |
| Frost | `mp_frostbite` |
| Grind | `mp_skate` |
| Hijacked | `mp_hijacked` |
| Hydro | `mp_hydro` |
| Magma | `mp_magma` |
| Meltdown | `mp_meltdown` |
| Mirage | `mp_mirage` |
| Nuketown 2025 | `mp_nuketown_2020` |
| Overflow | `mp_overflow` |
| Plaza | `mp_nightclub` |
| Pod | `mp_pod` |
| Raid | `mp_raid` |
| Rush | `mp_paintball` |
| Slums | `mp_slums` |
| Standoff | `mp_village` |
| Studio | `mp_studio` |
| Takeoff | `mp_takeoff` |
| Turbine | `mp_turbine` |
| Uplink | `mp_uplink` |
| Vertigo | `mp_vertigo` |
| Yemen | `mp_socotra` |
