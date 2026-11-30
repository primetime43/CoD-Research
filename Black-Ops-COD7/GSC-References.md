# GSC Builtins and PS3 Zombies SDK

## Script-level builtin names

DEREKTROTTER posted a categorized Black Ops GSC function list in April 2012. The opening post gives names, with the game build and platform unspecified. The examples below keep the spellings used in that list. [Black Ops GSC function list](https://nextgenupdate.com/forums/call-duty-black-ops/538200-gsc-black-ops-list-functions-2.html)

| Area | Examples |
| --- | --- |
| Animation metadata | `getanimassettype`, `getanimlength`, `getnotetracktimes` |
| Model tags | `gettagangles`, `gettagorigin` |
| Configuration | `getdvar`, `getdvarfloat`, `getdvarint` |
| Entity lookup | `getent`, `getentarray`, `getentbynum`, `getentitynumber` |
| Entity geometry | `getorigin`, `getcentroid`, `getbrushmodelcenter` |
| Effects | `loadfx`, `playfx`, `playfxontag`, `playloopedfx` |

## PS3 Zombies SDK for BLES01031 1.13

mr-shakos identifies the target as the PS3 Zombies executable from `BLES01031` title update 1.13 and gives its PowerPC TOC as `0x00A544B0`. The release post reports 12,746 executable function records, 895 GSC builtins, and 65 engine-binding records. These counts describe the release author's catalog. [BO1 SDK release post](https://nextgenupdate.com/forums/black-ops-mods-patches-tutorials/1039918-ps3-bo1-sdk-gsc-sprx-have-fun.html)

The release post distinguishes its raw function inventory (`functions.csv/json`) from reviewed symbol labels (`semantic-functions.csv`). Unresolved records retain an address-based placeholder. The author treats GSC builtins as VM entry points and maintains a separate typed native API. Keep the executable identity attached to any finding taken from that catalog. [SDK layout and confidence notes](https://nextgenupdate.com/forums/black-ops-mods-patches-tutorials/1039918-ps3-bo1-sdk-gsc-sprx-have-fun.html)

The archive and binary mentioned in the release post have not been inspected for these notes. See [PS3 1.13 Addresses](PS3-113-Addresses.md) for the separate multiplayer and Zombies offset collections already in the wiki.
