# PS3 Patch FastFile Research

Blackstorm's June 2011 post records a PS3 `patch_mp` sample, including its outer block framing and the metadata immediately before a GSC rawfile name. The post does not identify the title update or give an executable or file hash. Its observations are tied to the example and should be checked against a matching sample before being used as format rules. [Basic PS3 FF Research](https://nextgenupdate.com/forums/call-duty-modern-warfare-2/416983-basic-ps3-ff-research.html)

## Observations from the sample

| Location in the example | Reported meaning |
| --- | --- |
| File bytes `0x1D`–`0x20` | File size field |
| File bytes `0x21`–`0x24` | Maximum file size field |
| File bytes `0x25`–`0x26` | Size field for the first compressed block |
| GSC name position minus `0x0C` | Compressed size |
| GSC name position minus `0x08` | Decompressed size |
| Decompressed block length | `0x10000` bytes in the author's example, with final-block padding |

The wiki's [FastFile format](FastFiles.md) covers multiple variants, including an unsigned layout with a zlib stream after a 25-byte header. The forum's first block-size field is at hexadecimal `0x25`, which is decimal 37. Keep that example separate from the 25-byte layout. The wiki's [Zone documentation](Zone.md#raw-file-format) describes additional rawfile fields and distinguishes the first entry from subsequent entries.

## Title update 1.12 patch inventory

A separate thread records filename ranges for a 1.12 patch, including `mp_fuel2.gsc` at `0xC81E`–`0xC931`. The thread is a lead for building a file inventory for that patch. Confirm the input, offset coordinate system, and endpoint convention before using the ranges in a parser. [MW2 Patch 1.12 GSC Offsets](https://nextgenupdate.com/forums/call-duty-modern-warfare-2/319978-info-mw2-patch-112-all-gsc-offsets.html)
