# MW3 Xbox 360 Custom Mode Saves

The Xbox 360 private-match example on Se7enSins describes a custom mode saved under a name such as `cmr_save_e000000000000`. The save includes mode settings and preset classes. A separate list compiled by Cakes records the values used in several class fields. The posts leave the title update and media ID unspecified. [Xbox 360 CMR example](https://www.se7ensins.com/forums/threads/op-xbox-first-tut-usb-mw3-cmr-modding.701655/) · [CMR value list](https://www.se7ensins.com/forums/threads/cmr-hex-values-converted.706528/)

## Preset class example

The Xbox 360 post shows the sequence `01 0A 00 07` ahead of one class name. The offsets in this table are relative to that sequence. The post also describes a 14-character class-name limit. It does not give a fixed file offset for the class record. [Annotated Xbox 360 example](https://www.se7ensins.com/forums/threads/op-xbox-first-tut-usb-mw3-cmr-modding.701655/)

| Relative byte | Field | Example |
| --- | --- | --- |
| `+0` | Camo | `0x01` (Classic) |
| `+1` | Weapon | `0x0A` (AK-47) |
| `+2` | Proficiency | `0x00` (none) |
| `+3` | Attachment | `0x07` (Heartbeat Sensor) |

The two forum posts also agree on M60E4 (`0x22`), Gold camo (`0x0D`), and Red Dot Sight (`0x01`). Values are interpreted within their fields. For example, `0x07` identifies the ACR in the weapon list and Heartbeat Sensor in the attachment list. [CMR value list](https://www.se7ensins.com/forums/threads/cmr-hex-values-converted.706528/)

## Checksum observation

The Xbox 360 example identifies the first four bytes of the CMR data as a CRC-32 over the bytes beginning at `0x04` and continuing to the end. The report describes the checksum range for the shown save. A matching sample is needed to verify the stored byte order and whether the range applies to other builds. [Xbox 360 checksum discussion](https://www.se7ensins.com/forums/threads/op-xbox-first-tut-usb-mw3-cmr-modding.701655/)
