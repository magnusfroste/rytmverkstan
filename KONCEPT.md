# Rytmverkstan – koncept och testplan

**Mål (en sak):** eleven kan bygga en rytm genom att sätta slag på taktens åttondelar – puls, rytm och taktart.
**Målgrupp:** musik åk 7–9 (13–15 år). Läsning är tillåten i bandet, men uppgiften finns även som ljud.
**Kärnmekanik:** takten ritas som en rad rutor (4 fjärdedelar, 8 åttondelar eller 6 åttondelar i 3/4). Ett tryck sätter eller tar bort ett slag. *Lyssna* spelar målet, *Min rytm* spelar elevens egen rytm med klick, *Kolla* jämför. Allt sker med fingret; ingen dragning, inga menyer.
**Session:** 3 nivåer × 5 uppgifter, ca 5 minuter.
**Belöning:** stjärna per rytm som stämmer på första försöket, och eleven kan berätta "jag byggde en synkop i 3/4".
**Vad barnet lär:** puls och underdelning (fjärdedel vs åttondel), taktarterna 4/4 och 3/4, samt synkop (slag mellan de vanliga slagen). Hörselträning och notation i samma handling.
**Lgr22:** MU.7-9.2.4 "Musikaliska byggstenar: puls, rytm, tempo, taktarter, klang, tonhöjd, dynamik, fraser, perioder, musikalisk form, ackord, ackompanjemangsmodeller och basgångar." (citat ur Skolverket) samt MU.7-9.1.2 om rytmisk improvisation med musikaliska byggstenar som utgångspunkt.
**Varför iPad:** en rad stora tryckytor (≥44 px, i praktiken 80–214 px), ingen scroll, klickljud via WebAudio utan filer, förinspelad röst som fungerar offline.

## Testplan (mätbara krav)
1. Spelbart med bara fingrar: varje ruta och knapp ≥44×44 px, hela rundan går att spela med touch.
2. Allt ryms: `scrollHeight-innerHeight = 0` och `scrollWidth-innerWidth = 0` i 1024×768, 768×1024, 390×844, 1440×900.
3. Uppgiften går att lösa både med ljud och med text (muted path): texten beskriver exakt de slag som mönstret innehåller – kontrolleras maskinellt i `verify.cjs`.
4. Återkoppling och nytt försök: rätt ger stjärna + förklaring, fel 1 ger ledtråd och spelar målet, fel 2 visar rätt slag pulserande utan stjärnförlust.
5. Innehåll: 15 uppgifter, fem per nivå, unika mönster per nivå, nivå 2 innehåller slag på "och", nivå 3 innehåller synkoper.
6. Röst: varje mening appen säger har en mp3 (39 filer), `grep -c speechSynthesis` = 0.
7. Inga konton, ingen reklam, inga länkar ut, inga uppgifter om barn.

## Validering (go/no-go)
Andra agents delegate var inte tillgänglig i den här körningen; valideringen gjordes som en hård egen granskning mot de tre frågorna:
(a) **Spelar ett barn frivilligt i 5 minuter?** Ja – loopen är "lyssna, bygg, hör resultatet", och eleven hör sin egen rytm direkt. Risken är att nivå 1 är för lätt för 13-åringar; den är medvetet kort (fem uppgifter) och nivå 2–3 bär svårigheten.
(b) **Verkligt kunskapskrav?** Ja – MU.7-9.2.4 namnger puls, rytm och taktarter ordagrant, och uppgifterna tränar just underdelning och synkop.
(c) **Teknisk risk?** Medel: WebAudio kräver ett användartryck (löst med upplåsning på första pointerdown och på Spela), och rytmljudet måste stämmas av mot den visuella markeringen (0,26 s per åttondel).
**Beslut: GO.**
