<details>
<summary>Client Offsets</summary>

```C
// G_entity - 0x10C58D0
Size - 0x330

Classname = 0x10C58D0 + (client * 0x330) + 0x1A4;
origin = 0x10C58D0 + (client * 0x330) + 0x164;
Model = 0x10C58D0 + (client * 0x330) + 0x19C;
Spawnflags = 0x10C58D0 + (client * 0x330) + 0x1B0;
Target = 0x10C58D0 + (client * 0x330) + 0x1A6;
Targetname  = 0x10C58D0 + (client * 0x330) + 0x1A8;
Script_noteworthy = 0x10C58D0 + (client * 0x330) + 0x1AA;
Count = 0x10C58D0 + (client * 0x330) + 0x254;
Health = 0x10C58D0 + (client * 0x330) + 0x1D4;
Dmg = 0x10C58D0 + (client * 0x330) + 0x1DC;
Angles = 0x10C58D0 + (client * 0x330) + 0x170;
Birthtime = 0x10C58D0 + (client * 0x330) + 0x32C;



//Need to be verified
//G_client - 0x11BD15C; //can someone double check I got no PS3
Size - 0x3C?? // I guess 0x3C6C

 Maxhealth = 0x11BD15C + (client * Size) + 0x3A58;
 Hasradar = 0x11BD15C + (client * Size) + 0x3C54;
 Disallowvehicleusage = 0x11BD15C + (client * Size) + 0x3C60;
 killcamentity = 0x11BD15C + (client * Size) + 0x39B4;
 Spectatorclient = 0x11BD15C + (client * Size) + 0x39B0;
 Archivetime = 0x11BD15C + (client * Size) + 0x39BC;
 Psoffsettime = 0x11BD15C + (client * Size) + 0x3B14;
 Pers = 0x11BD15C + (client * Size) + 0x39D0;
 Usingturret = 0x11BD15C + (client * Size) + 0xCC; //Value = 0x300
 Usingvehicle  = 0x11BD15C + (client * Size) + 0xCC; //Value = 0x4000
 Vehicleposition = 0x11BD15C + (client * Size) + 0xEEC;

 https://nextgenupdate.com/forums/world-at-war-mods-patches-tutorials/897910-cod-5-offset-dump-107-will-updated.html
```

</details>

## Client name and clan tag

A separate PS3 collection reports the in-game name at `0x011C0C14` and the clan tag at `0x011C0C50`. The post lists `0x3BEC` and `0x3C6C` as possible client strides, with no build identified for either value. [NextGenUpdate PS3 offsets thread](https://nextgenupdate.com/forums/world-at-war-mods-patches-tutorials/853522-call-duty-world-war-offsets-addresses-scripts-ect-2.html)
