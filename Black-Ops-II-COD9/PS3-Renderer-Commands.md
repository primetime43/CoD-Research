# Black Ops II PS3 Renderer Commands

SC58's July 2015 post reconstructs the renderer commands for 2D text and stretched images. A reply shows the same addresses in PS3 function descriptors. The post leaves the title update, game mode, and executable hash unspecified. Its `Dvar_GetBool` address, `0x003DA948`, agrees with the [1.19 engine symbol list](Engine-and-GSC-Research.md#title-update-119-engine-symbols). That one match is a build-identification lead. [NextGenUpdate renderer reconstruction](https://nextgenupdate.com/forums/black-ops-2-mods-cheats-guides/832886-cengine-text-shader-rebuilt.html) · [PS3 declaration discussion](https://nextgenupdate.com/forums/black-ops-2-mods-cheats-guides/832886-cengine-text-shader-rebuilt-2.html)

## Command layouts

Both posted records begin with `GfxCmdHeader`. Its fields are a 16-bit byte count at `0x00`, followed by one-byte command ID and UI 3D fields at `0x02` and `0x03`. The offsets below are derived from the posted declarations with 32-bit pointers and natural C alignment. They describe the reconstruction. [Posted declarations](https://nextgenupdate.com/forums/black-ops-2-mods-cheats-guides/832886-cengine-text-shader-rebuilt.html)

| Command | ID passed to the buffer allocator | Selected byte offsets |
| --- | --- | --- |
| `GfxCmdStretchPic` | `0x0A` | Material pointer `0x04`, X and Y `0x08` and `0x0C`, width and height `0x14` and `0x18`, texture coordinates `0x1C`–`0x28`, packed color `0x2C` |
| `GfxCmdDrawText2D` | `0x10` | Font pointer `0x1C`, X and Y scale `0x20` and `0x24`, packed color `0x28`, render flags `0x30`, effect birth time `0x40`, text bytes `0x64` |

The stretched-image helper requests `0x30` bytes, which agrees with its declared layout. The text helpers copy the string bytes and append a NUL. In the public forum rendering, an emoticon obscures part of the text allocation expression. The text offset above follows from the declaration. [Posted helper examples](https://nextgenupdate.com/forums/black-ops-2-mods-cheats-guides/832886-cengine-text-shader-rebuilt.html)

For typewriter effects, the example sets a combined render flag mask of `0x880` after the glow helper succeeds and an effect birth time is present. It then records the birth, letter, and decay timings. For both text examples, `r_dualPlayActive` halves vertical scale only. [Posted helper examples](https://nextgenupdate.com/forums/black-ops-2-mods-cheats-guides/832886-cengine-text-shader-rebuilt.html)

## Reported renderer symbols

| Symbol | Address |
| --- | --- |
| `R_GetCommandBuffer` | `0x00769F6C` |
| `R_ConvertColorToBytes` | `0x00794980` |
| `SetDrawText2DGlowParms` | `0x0076A9B8` |
| `Material_RegisterHandle` | `0x00763220` |
| `R_RegisterFont` | `0x0075A2C0` |
