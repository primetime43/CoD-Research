# Ghosts Xbox 360 Engine Addresses

Parse's Se7enSins compilation groups Ghosts examples by title update. The entries below preserve the title-update labels supplied by the examples. The thread leaves the media ID and executable hash unspecified. [Ghosts managed code collection](https://www.se7ensins.com/forums/threads/all-tu-managed-code-list-community.1063920/)

| Title update | Symbol | Reported address |
| --- | --- | --- |
| TU10 | `G_EntityAttach` | `0x82428710` |
| TU10 | `G_EntityDetach` | `0x82428848` |
| TU17 | `G_ModelIndex` | `0x822554E8` |
| TU17 | `Scr_NotifyNum` | `0x82496EB8` |
| TU17 | `Scr_FreeHudElemConstStrings` | `0x823E9330` |
| TU17 | `Scr_FreeEntityNum` | `0x82493A10` |

The TU10 attachment example appears inside the wider TU17 section and labels its two addresses inline. The model example in that section declares a 16-bit return value for `G_ModelIndex` and stores it at entity offset `0x170`. The [PS3 runtime notes](PS3-Runtime-Layouts.md) report the model field at `0x171`. The two offsets are consistent with the PS3 note identifying the low byte of a big-endian 16-bit field, though matching disassembly would be needed to confirm the relationship.

## TU17 campaign

XeCrout's February 2019 post is tagged Xbox 360 and explicitly labels these addresses as campaign TU17. It leaves the executable filename, hash, and media ID unspecified. The table records the rendering, UI, and configuration symbols from that build report. [Se7enSins TU17 campaign offsets](https://www.se7ensins.com/forums/threads/ghosts-tu17-campaign-offsets.1758677/)

| Symbol | Reported address |
| --- | --- |
| `Menu_PaintAll` | `0x8242BEB8` |
| `Material_RegisterHandle` | `0x82542178` |
| `CG_DrawRotatedPicPhysical` | `0x821C9C48` |
| `R_AddCmdDrawStretchPic` | `0x825529E0` |
| `Dvar_GetString` | `0x8244FD68` |
| `R_RegisterFont` | `0x82535C18` |
