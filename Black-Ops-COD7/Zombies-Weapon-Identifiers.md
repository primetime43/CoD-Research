# Black Ops Zombies Weapon Identifiers

Newelly's April 2012 Zombies reference preserves weapon strings used by Black Ops scripts and configs. The tables pair the 34 base and upgraded entries in that list. The inventory leaves the exact build and availability by map unspecified. [NextGenUpdate weapon list](https://nextgenupdate.com/forums/call-duty-black-ops/536476-some-useful-zombie-dvars-weapons.html)

The upgrade name can include extra components. For example, the M16 changes from `m16_zm` to `m16_gl_upgraded_zm`, and the AUG changes from `aug_acog_zm` to `aug_acog_mk_upgraded_zm`. Those pairs also appear in the posted `add_zombie_weapon` registrations. [Archived GSC registrations](https://nextgenupdate.com/forums/call-duty-black-ops/350203-decompressing-black-ops-ff-files.html)

## Firearms

| Weapon | Base identifier | Upgraded identifier |
| --- | --- | --- |
| M1911 | `m1911_zm` | `m1911_upgraded_zm` |
| Python | `python_zm` | `python_upgraded_zm` |
| CZ75 | `cz75_zm` | `cz75_upgraded_zm` |
| CZ75 dual wield | `cz75dw_zm` | `cz75dw_upgraded_zm` |
| AK-74u | `ak74u_zm` | `ak74u_upgraded_zm` |
| MP5K | `mp5k_zm` | `mp5k_upgraded_zm` |
| MP40 | `mp40_zm` | `mp40_upgraded_zm` |
| MPL | `mpl_zm` | `mpl_upgraded_zm` |
| PM63 | `pm63_zm` | `pm63_upgraded_zm` |
| Spectre | `spectre_zm` | `spectre_upgraded_zm` |
| Stakeout | `ithaca_zm` | `ithaca_upgraded_zm` |
| Olympia | `rottweil72_zm` | `rottweil72_upgraded_zm` |
| SPAS-12 | `spas_zm` | `spas_upgraded_zm` |
| HS10 | `hs10_zm` | `hs10_upgraded_zm` |
| M14 | `m14_zm` | `m14_upgraded_zm` |
| M16 | `m16_zm` | `m16_gl_upgraded_zm` |
| G11 | `g11_lps_zm` | `g11_lps_upgraded_zm` |
| FAMAS | `famas_zm` | `famas_upgraded_zm` |
| AUG | `aug_acog_zm` | `aug_acog_mk_upgraded_zm` |
| Galil | `galil_zm` | `galil_upgraded_zm` |
| Commando | `commando_zm` | `commando_upgraded_zm` |
| FN FAL | `fnfal_zm` | `fnfal_upgraded_zm` |
| Dragunov | `dragunov_zm` | `dragunov_upgraded_zm` |
| L96A1 | `l96a1_zm` | `l96a1_upgraded_zm` |
| RPK | `rpk_zm` | `rpk_upgraded_zm` |
| HK21 | `hk21_zm` | `hk21_upgraded_zm` |

## Launchers, wonder weapons, and other weapons

| Weapon | Base identifier | Upgraded identifier |
| --- | --- | --- |
| M72 LAW | `m72_law_zm` | `m72_law_upgraded_zm` |
| China Lake | `china_lake_zm` | `china_lake_upgraded_zm` |
| Ray Gun | `ray_gun_zm` | `ray_gun_upgraded_zm` |
| Thundergun | `thundergun_zm` | `thundergun_upgraded_zm` |
| Winter's Howl | `freezegun_zm` | `freezegun_upgraded_zm` |
| Explosive Crossbow | `crossbow_explosive_zm` | `crossbow_explosive_upgraded_zm` |
| Ballistic Knife | `knife_ballistic_zm` | `knife_ballistic_upgraded_zm` |
| Ballistic Knife with Bowie Knife | `knife_ballistic_bowie_zm` | `knife_ballistic_bowie_upgraded_zm` |

## Other identifiers in the list

The post also lists `frag_grenade_zm`, `claymore_zm`, `zombie_cymbal_monkey`, `minigun_zm`, `ak47_zm`, and `defaultweapon` without an upgrade pair. The published GSC sample registers the frag grenade, claymore, and monkey bomb with an undefined upgrade. [Archived GSC registrations](https://nextgenupdate.com/forums/call-duty-black-ops/350203-decompressing-black-ops-ff-files.html)

See [Zombies Map Identifiers](Zombies-Map-Identifiers.md) for internal map names.
