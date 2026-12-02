/* data.js – Rytmverkstan. Uppgifterna är byggda som mönster över taktens slag,
   så att beskrivningen kan räknas fram ur mönstret i stället för att skrivas för hand. */
(function (g) {
  'use strict';

  var NAMN = {
    fyra: ['1', '2', '3', '4'],
    atta: ['1', '1-och', '2', '2-och', '3', '3-och', '4', '4-och'],
    tre: ['1', '1-och', '2', '2-och', '3', '3-och']
  };

  function beskriv(monster, namn) {
    var slagna = [];
    for (var i = 0; i < monster.length; i++) if (monster[i]) slagna.push(namn[i]);
    if (!slagna.length) return 'Inga slag i takten.';
    if (slagna.length === 1) return 'Bara slag på ' + slagna[0] + '.';
    return 'Slag på ' + slagna.slice(0, -1).join(', ') + ' och ' + slagna[slagna.length - 1] + '.';
  }

  var RÅ = [
    /* nivå 1 – 4/4, fjärdedelar */
    { niva: 1, takt: '4/4', slag: 'fyra', monster: [1, 0, 1, 0],
      forklaring: 'Två slag i en 4/4-takt: ettan och trean. Ettan är taktens starkaste slag.' },
    { niva: 1, takt: '4/4', slag: 'fyra', monster: [1, 0, 0, 0],
      forklaring: 'Ett enda slag på ettan. Tystnaden på 2, 3 och 4 är också musik – pulsen finns kvar.' },
    { niva: 1, takt: '4/4', slag: 'fyra', monster: [1, 1, 1, 1],
      forklaring: 'Fyra jämna slag: en puls på varje fjärdedel. Så här känns grundpulsen i 4/4.' },
    { niva: 1, takt: '4/4', slag: 'fyra', monster: [0, 1, 0, 1],
      forklaring: 'Slag på tvåan och fyran kallas backbeat och är ryggraden i pop och rock.' },
    { niva: 1, takt: '4/4', slag: 'fyra', monster: [1, 1, 0, 0],
      forklaring: 'Två slag tätt följt av två tysta slag. Rytmen lutar framåt mot taktens början.' },

    /* nivå 2 – 4/4, åttondelar */
    { niva: 2, takt: '4/4', slag: 'atta', monster: [1, 0, 1, 0, 1, 0, 1, 0],
      forklaring: 'Samma fyra slag som i nivå 1, men nu ser du åttondelarna mellan dem. Fjärdedelar = varannan åttondel.' },
    { niva: 2, takt: '4/4', slag: 'atta', monster: [1, 1, 1, 1, 1, 1, 1, 1],
      forklaring: 'Åttondelar: dubbelt så många slag som fjärdedelar, jämnt fördelade över takten.' },
    { niva: 2, takt: '4/4', slag: 'atta', monster: [1, 0, 0, 1, 1, 0, 0, 1],
      forklaring: 'Här ligger slagen inte bara på slagen utan också på 2-och och 4-och – rytmen skjuts fram.' },
    { niva: 2, takt: '4/4', slag: 'atta', monster: [1, 0, 1, 1, 1, 0, 1, 0],
      forklaring: 'Ett par åttondelar på 2 och 2-och gör rytmen tätare just där.' },
    { niva: 2, takt: '4/4', slag: 'atta', monster: [1, 1, 0, 0, 1, 0, 1, 1],
      forklaring: 'Rytmen börjar med två snabba slag och slutar med två snabba slag – en ram runt takten.' },

    /* nivå 3 – 3/4 med synkop */
    { niva: 3, takt: '3/4', slag: 'tre', monster: [1, 0, 1, 0, 1, 0],
      forklaring: '3/4 betyder tre slag i takten. Här är alla tre slagna: ett, två, tre.' },
    { niva: 3, takt: '3/4', slag: 'tre', monster: [1, 0, 0, 1, 1, 0],
      forklaring: 'Synkop: slaget på 2-och kommer mellan slagen och driver takten framåt mot trean.' },
    { niva: 3, takt: '3/4', slag: 'tre', monster: [1, 1, 1, 1, 1, 1],
      forklaring: 'Alla sex åttondelar i en 3/4-takt. Sex åttondelar = tre fjärdedelar.' },
    { niva: 3, takt: '3/4', slag: 'tre', monster: [1, 0, 1, 1, 0, 1],
      forklaring: 'Två täta par: 2 med 2-och, och 3-och efter en tyst trea. Rytmen har två framåtlut.' },
    { niva: 3, takt: '3/4', slag: 'tre', monster: [0, 1, 1, 0, 0, 1],
      forklaring: 'Rytmen börjar på 1-och i stället för på ettan – en förskjutning som kallas off-beat.' }
  ];

  var UPPGIFTER = RÅ.map(function (u, i) {
    var namn = NAMN[u.slag];
    return {
      nr: i + 1, niva: u.niva, takt: u.takt, slag: u.slag, namn: namn,
      monster: u.monster, text: beskriv(u.monster, namn), forklaring: u.forklaring
    };
  });

  var FRASER = {
    start: 'Rytmverkstan. Lyssna på rytmen och bygg den själv.',
    niva: [
      'Nivå 1. Fyra slag i takten. Lyssna och bygg.',
      'Nivå 2. Nu kommer åttondelarna. Lyssna och bygg.',
      'Nivå 3. Tre slag i takten, med synkoper. Lyssna och bygg.'
    ],
    fel1: 'Inte riktigt. Lyssna på målet och jämför med din rytm.',
    fel2: 'Här är rytmen. De gula slagen ska vara med.',
    klarniva: 'Nivån är klar!',
    klar: 'Alla nivåer är klara! Du kan bygga rytmer.',
    lyssna: 'Så här låter målet.',
    min: 'Så här låter din rytm.'
  };

  g.RV = { NAMN: NAMN, UPPGIFTER: UPPGIFTER, FRASER: FRASER, beskriv: beskriv };
})(typeof window !== 'undefined' ? window : globalThis);
