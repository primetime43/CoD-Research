# HUD Text and Localized String Limits

Amanda's 2012 thread reports a CoD4 PC experiment on how many additional distinct strings a match could display. The experiment changed challenge-name precaching in the rank script so the game reused a challenge display name. These are measured results for the author's setup. The thread does not establish a universal ceiling or verify the proposed PS3 improvement. [NextGenUpdate experiment](https://nextgenupdate.com/forums/call-duty-4-modern-warfare/522695-sacrifice-gsc-save-up-263-unique-strings-6.html)

| PC test | Additional distinct strings reported |
| --- | --- |
| Original challenge-name precaching | 90 |
| Shared challenge display name | 353 |
| Difference | 263 |

The same thread reports that reusing the same text across HUD elements or players did not consume additional slots in that test. Text containing a new player name could consume another slot when a player joined mid-match. These observations make the set of distinct strings over the course of the match a better explanation for the reported overflow than the number of visible text elements. [Follow-up discussion](https://nextgenupdate.com/forums/call-duty-4-modern-warfare/522695-sacrifice-gsc-save-up-263-unique-strings-6.html)

## CoD4x server behavior

CoD4x has its own server-side implementation of HUD text replacement. Its `HECmd_SetText` handler clears the HUD element's previous text reference, then checks whether the old localized configstring is precached or still referenced by another HUD element. It clears the old configstring only when those checks pass. It then resolves the replacement text to a localized string index. This implementation explains why runtime string behavior can differ on CoD4x. [CoD4x HUD source](https://github.com/callofduty4x/CoD4x_Server/blob/master/src/scr_vm_functions.c)
