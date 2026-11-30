# Ghosts Asset Name Archives

CraigChrist8239's November 2013 partial dump links separate text inventories for six asset groups. The counts below are nonempty lines in the linked inventories. The post leaves the exact platform and title update unspecified. [Se7enSins partial asset dump](https://www.se7ensins.com/forums/threads/partial-asset-dump.1007161/)

| Asset group | Lines | Example identifier | Text inventory |
| --- | --- | --- | --- |
| Animations | 3,923 | `viewmodel_magnum_fire` | [Animation names](https://pastebin.com/raw/Tiigftx4) |
| Models | 1,256 | `weapon_sc2010_gold` | [Model names](https://pastebin.com/raw/h34FHBn8) |
| Materials and textures | 960 | `mtl_ovrd_0` | [Material and texture names](https://pastebin.com/raw/v7mPdYpw) |
| Sounds | 11,661 | `action_denied` | [Sound names](https://pastebin.com/raw/Fhq7fqan) |
| Weapons | 135 | `smoke_grenade_mp` | [Weapon names](https://pastebin.com/raw/c9ehyARv) |
| Effects | 1,294 | `fx/misc/missing_fx` | [Effect names](https://pastebin.com/raw/4p9V4CFM) |

The same post links a declared DVar list with 990 `//Name:` rows. Each row is paired with a numeric type tag. It lists `bot_DifficultyDefault` with `0x6`, `r_dof_enable` with `0x0`, and `g_gametype` with `0x7`. Some names appear more than once, and the list gives no current or default values. [Declared DVar list](https://pastebin.com/raw/HP4AbNyL)

## Sound PAK observations

TheOriginalTube's December 2013 IW6 Sound Unpacker notes describe audio `.pak` files containing concatenated FLAC streams. The author says the beta tool separated the streams and used FLAC 1.2.1 to decode them to WAV. The author found no names in the streams and left the mapping to in-game sound names unresolved. The reported layout applies to the files examined for the release. The post leaves the platform and title update unspecified. [Se7enSins IW6 Sound Unpacker](https://www.se7ensins.com/forums/threads/release-iw6-sound-unpacker.1024812/)
