# Weapon Identifiers

NextGenUpdate's Gun Game thread preserves the weapon strings used in a multiplayer script and a later Zombies script. The tables group the strings by where those examples use them. The scripts use these lists for custom progression, so their order reflects the author's setup and their coverage is limited to the examples. [WaW Gun Game thread](https://nextgenupdate.com/forums/call-duty-world-at-war/377163-code-gun-game.html)

## Multiplayer

| Weapon identifiers from the multiplayer example |
| --- |
| `colt_mp`, `nambu_mp`, `walther_mp`, `gewehr43_mp`, `m1carbine_mp`, `stg44_mp` |
| `shotgun_mp`, `doublebarreledshotgun_mp`, `springfield_mp`, `kar98k_mp`, `ptrs41_mp` |
| `mp40_mp`, `ppsh_mp`, `type100smg_mp`, `thompson_mp`, `bazooka_mp` |
| `dp28_mp`, `bar_mp`, `mg42_mp`, `fg42_mp`, `defaultweapon_mp` |

## Zombies

The later example uses the following 20 strings in both Shi No Numa (`nazi_zombie_sumpf`) and Der Riese (`nazi_zombie_factory`). See [Zombies Map Identifiers](Zombies-Map-Identifiers.md) for the map names and their origins.

| Weapon identifiers used in both map branches |
| --- |
| `zombie_colt`, `zombie_m1carbine`, `zombie_sw_357`, `zombie_mp40`, `zombie_m1garand` |
| `zombie_gewehr43`, `zombie_stg44`, `zombie_thompson`, `ptrs41_zombie`, `m1garand_gl_zombie` |
| `zombie_ppsh`, `m2_flamethrower_zombie`, `zombie_doublebarrel`, `zombie_shotgun`, `zombie_bar` |
| `zombie_fg42`, `zombie_30cal`, `zombie_mg42`, `panzerschrek_zombie`, `tesla_gun` |

### Upgraded weapons in the Der Riese example

| Upgraded weapon identifiers used in the Der Riese branch |
| --- |
| `zombie_colt_upgraded`, `zombie_sw_357_upgraded`, `zombie_m1carbine_upgraded`, `zombie_m1garand_upgraded`, `zombie_gewehr43_upgraded` |
| `zombie_stg44_upgraded`, `zombie_thompson_upgraded`, `zombie_mp40_upgraded`, `zombie_type100_smg_upgraded`, `ptrs41_zombie_upgraded` |
| `m2_flamethrower_zombie_upgraded`, `zombie_doublebarrel_upgraded`, `zombie_shotgun_upgraded`, `zombie_bar_upgraded`, `zombie_fg42_upgraded` |
| `zombie_30cal_upgraded`, `zombie_mg42_upgraded`, `zombie_ppsh_upgraded`, `panzerschrek_zombie_upgraded`, `tesla_gun_upgraded` |

Use the exact strings when searching GSC files. The Zombies names can place `zombie` on either side of the weapon name, as in `zombie_ppsh` and `ptrs41_zombie`. The Type 100 uses `type100smg_mp` in multiplayer and `zombie_type100_smg_upgraded` in the Der Riese example.
