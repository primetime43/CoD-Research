# Call of Duty: Modern Warfare 2 Research Wiki

Research information and technical documentation for **Call of Duty: Modern Warfare 2 (CoD6/MW2)**.

## Purpose

This research wiki preserves community knowledge collected over the years from various forum threads and posts—much of which has become difficult to access or lost as forums have been shut down—and organizes it in a central location.

## Supported Platforms

Documentation covers platform-specific differences where applicable:
- **PS3** - Big-endian, includes pixelshader and vertexshader
- **Xbox 360** - Big-endian, signed MP files, no vertexshader
- **PC** - Little-endian, includes all shader types plus vertexdecl

## Directory

### FastFiles
Documentation on the FastFile (.ff) archive format and Zone files.

- [FastFiles.md](FastFiles/FastFiles.md) - FastFile compression/decompression format, DB_Header structure
- [Zone.md](FastFiles/Zone.md) - Zone file structure (header, asset pool, raw files, footer)
- [AssetTypes.md](FastFiles/AssetTypes.md) - Complete asset type IDs for all platforms

### PS3

- [Function addresses](PS3/Function-Addresses.md) - The 528-entry NextGenUpdate engine function list
- [Memory offsets](PS3/Memory-Offsets.md) - Client and entity layouts, stats, playlists, and brushmodels
- [Multiplayer map names](PS3/Multiplayer-Map-Names.md) - Map-name fragments used by the NextGenUpdate collection's PS3 lookup
- [Multiplayer weapon identifiers](PS3/Weapon-Identifiers.md) - 1,166 names and values from the PS3 collection's enum

### Xbox 360

- [Engine and DVar research](Xbox-360-Research.md) - GSC builtin registrations, TU8 engine symbols, and diagnostic DVars

### Key MW2 Differences from CoD4/WaW

| Feature | CoD4/WaW | MW2 |
|---------|----------|-----|
| FF Version | 0x01 (CoD4), 0x183 (WaW) | 0x10D (console), 0x114 (PC) |
| Zone Header | 52 bytes | 52 bytes PS3 (Xbox 360: 48, PC: 56) |
| Raw File Compression | No | Yes (zlib) |
| First Raw File Header | 12 bytes | 20 bytes |
| Two-Level Compression | No | Yes (FF blocks + zone files) |

## External References

- [COD Research Wiki](https://codresearch.dev/) - Community wiki with additional documentation
- [OpenAssetTools](https://github.com/Laupetin/OpenAssetTools) - FastFile parsing/compilation tools
- [CoD-FF-Tools](https://github.com/primetime43/CoD-FF-Tools) - FastFile editor for PS3/Xbox 360

## Contributing

Contributions are welcome! If you have additional research or corrections, please submit a pull request.
