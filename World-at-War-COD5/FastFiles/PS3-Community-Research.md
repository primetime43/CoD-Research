# PS3 FastFile and Memory Research Sources

## French PS3 FastFile case study

D3CHIRURE analyzed FastFiles from the French PS3 edition, disc ID `BLES-00354`, in the latest update available when posted. The thread names `default.ff` and `patch_mp.ff` as separate inputs. The `patch_mp.ff` scan reports 44 raw DEFLATE streams, with each reported stream expanding to `0x10000` bytes. [NextGenUpdate case study](https://nextgenupdate.com/forums/call-duty-world-at-war/238258-an-analysis-could-help-you.html)

| Compressed position in `patch_mp.ff` | Extracted chunk | Compressed bytes reported |
| --- | --- | --- |
| `0x000478EF` | `000478ef.dat` | 17,466 |
| `0x0004BD2F` | `0004bd2f.dat` | 17,677 |

| Script | Range within extracted chunk |
| --- | --- |
| `_class.gsc` | `000478ef.dat` at `0x2D13`–`0xFFFF`, then `0004bd2f.dat` at `0x0000`–`0x1534` |
| `_gameobjects.gsc` | `0004bd2f.dat` at `0x1560`–`0xDA5A` |

The source gives compressed-stream positions and separate offsets inside the decompressed chunks. Its `_class.gsc` example shows a script spanning two chunks. The exact title update and range-end convention are unconfirmed. See [FastFiles](FastFiles.md) and [Zone Files](Zone.md) for the documented layouts.

## PS3 client layout cross-check

A later PS3 collection reports `0x011C0C14` for the in-game name and `0x011C0C50` for the clan tag. The two locations are `0x3C` bytes apart in the example. The post gives two alternatives for the distance to the next client, `0x3BEC` and `0x3C6C`, without assigning them to specific builds. Treat this as a separate observation alongside the wiki's [PS3 Client Offsets](../Offsets/PS3/Client%20Offsets.md). [NextGenUpdate PS3 offsets thread](https://nextgenupdate.com/forums/world-at-war-mods-patches-tutorials/853522-call-duty-world-war-offsets-addresses-scripts-ect-2.html)
