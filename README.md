# Rytmverkstan

Lyssna på en rytm och bygg den själv genom att sätta slag i takten. 15 uppgifter i tre nivåer: fjärdedelar i 4/4, åttondelar och synkoper i 3/4. Rytmen läses upp och spelas.

![Rytmverkstan](public/kort.png)

**Spela:** https://rytmverkstan.skolappar.org · **På Skolappar:** [skolappar.org/app/rytmverkstan](https://www.skolappar.org/app/rytmverkstan) · öppen källkod (MIT)

## Om appen

Rytmverkstan tränar puls, rytm och taktart i musik åk 7–9 (Lgr22 MU.7-9.2.4). Eleven hör en rytm och bygger den genom att sätta slag på taktens åttondelar – ett tryck sätter eller tar bort ett slag – och hör sedan sin egen rytm spelas med klick.

Nivå 1 håller sig till fjärdedelar i 4/4: slag på ettan och trean, backbeat på två och fyra, alla fyra slagen. Nivå 2 inför åttondelarna (1-och, 2-och …) och rytmer som ligger mellan de vanliga slagen. Nivå 3 byter taktart till 3/4 och använder synkop, där slaget kommer på 2-och i stället för på trean.

Knapparna Lyssna och Min rytm spelar målet respektive elevens egen rytm, så eleven kan jämföra med örat. Rätt rytm på första försöket ger en stjärna. Fel kostar inget: första felet ger en ledtråd och spelar målet, andra felet visar rätt slag pulserande. Uppgiften står också skriven och läses upp med förinspelad röst, så appen fungerar med ljudet avstängt.

Allt ritas i kod och klickljudet skapas med WebAudio – inga bildfiler, inga konton, ingen reklam, inga länkar ut och inga uppgifter om barn.

## Läroplanen

Rytmverkstan följer Lgr22 och tränar det här centrala innehållet:

- **Musik, åk 7–9 – Musicerande och musikskapande:** Rytmisk och melodisk improvisation med röst, rörelse och instrument med utgångspunkt i musikaliska byggstenar. (MU.7-9.1.2)
- **Musik, åk 7–9 – Musikens verktyg:** Musikaliska byggstenar: puls, rytm, tempo, taktarter, klang, tonhöjd, dynamik, fraser, perioder, musikalisk form, ackord, ackompanjemangsmodeller och basgångar. (MU.7-9.2.4)

## Om Skolappar

Rytmverkstan är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Rytmverkstan körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

Vanlig HTML, CSS och JavaScript utan byggsteg. Servera mappen med valfri webbserver:

```bash
cd public && python3 -m http.server 8080
```

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).
