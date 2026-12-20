// c02_costa2: 164–212 s (2:44–3:32) · La costa ahora más brava: mar picado, faro barriendo,
// barco meciéndose y vuelta al plano general que se apaga con el fade final del audio.
(() => {
  const SKY_TOP = '#1F2550', SEA_DK = '#1B2549', SEA_LT = '#3A9C98';
  const HORIZON = 610;

  function sky(t, clear = 0) {
    paint(rectPts(-400, -400, W + 800, HORIZON + 400), { wash: SKY_TOP, washOp: 255, fill: PAL.indigo, fillOp: 100, bleed: .06, tex: .7, border: .2, ink: null });
    paint(rectPts(-400, -400, W + 800, HORIZON + 400), { wash: mixCol(SKY_TOP, PAL.violet, .4 + clear * .4), washOp: 110, fill: PAL.violet, fillOp: 35, bleed: .2, tex: .5, border: .1, ink: null });
    // nubes alargadas
    for (let i = 0; i < 4; i++) {
      const y = 170 + i * 90 + wob(t, .07, i) * 10, x = -100 + ((t * (6 + i * 2) + i * 400) % (W + 600));
      paint(ellPts(x + 200, y, 320 - i * 50, 34 + i * 6, 20, 6), { wash: '#252B57', washOp: 120 - clear * 40, fill: PAL.indigo, fillOp: 50, bleed: .4, tex: .3, border: .1, ink: null });
    }
  }
  function moon(t, op = 1) {
    const x = 1460, y = 190, r = 74;
    paint(ellPts(x, y, r * 2.4, r * 2.4, 26, 8), { fill: PAL.cream, fillOp: 22 * op, bleed: .4, tex: .2, border: .1, ink: null });
    paint(ellPts(x, y, r, r, 22, 2), { wash: PAL.cream, washOp: 235 * op, fill: PAL.ochre, fillOp: 18, bleed: .12, tex: .4, border: .2, ink: null });
  }
  function sea(t, rough = 1) {
    paint([[-400, HORIZON], [W + 400, HORIZON], [W + 400, H + 500], [-400, H + 500]], { wash: SEA_DK, washOp: 255, fill: PAL.indigo, fillOp: 90, bleed: .05, tex: .8, border: .3, ink: null });
    paint([[-400, HORIZON + 140], [W + 400, HORIZON + 140], [W + 400, H + 500], [-400, H + 500]], { wash: SEA_LT, washOp: 50, fill: PAL.teal, fillOp: 28, bleed: .2, tex: .6, border: .1, ink: null });
    for (let i = 0; i < 8; i++) {
      const y0 = HORIZON + 30 + i * 46 + wob(t, .2 + i * .03, i) * 10, amp = (4 + i * 1.8 + pulse(t) * (2 + i * .8)) * rough;
      const pts = [];
      for (let k = 0; k <= 10; k++) pts.push([-80 + k * (W + 160) / 10, y0 + Math.sin(k * .8 + t * (1.2 + i * .12) + i) * amp]);
      inkLine(pts, .7 + i * .06, i % 3 ? PAL.teal : '#9FB9D8', 'inkfine', .6);
    }
    for (let i = 0; i < 5; i++) {
      const y0 = HORIZON + 30 + i * 36, ww = 80 - i * 9 + wob(t, .9, i) * 14;
      inkLine([[1460 - ww, y0], [1460 + ww, y0 + wob(t, .5, i) * 3]], 1, PAL.cream, 'inkfine', .5);
    }
  }
  function cliff(t) {
    paint([[-420, H + 300], [-420, 520], [-60, 470 + wob(t, .12) * 6], [120, 560], [230, 700], [260, H + 300]],
      { wash: '#2A2340', washOp: 250, fill: PAL.ink, fillOp: 120, bleed: .05, tex: .8, border: .5, ink: PAL.ink, sw: 1.4 });
    for (let i = 0; i < 4; i++) {
      const y0 = 600 + i * 70;
      inkLine([[140 + i * 14, y0], [240 + i * 6 + wob(t, .2, i) * 5, y0 + 50]], .6, '#9C8FB0', 'inkfine', .6);
    }
  }
  function lighthouse(t, big = 1) {
    const bx = 30, by = 512;
    const ang = -0.4 + Math.sin(t * .55) * .7, beam = 560 * big;
    paint(ellPts(bx, by - 150, 70, 70, 20, 6), { fill: PAL.ochre, fillOp: 55, bleed: .5, tex: .2, border: .1, ink: null });
    paint([[bx, by - 147], [bx + Math.cos(ang) * beam, by - 147 + Math.sin(ang) * beam - 80], [bx + Math.cos(ang) * beam, by - 147 + Math.sin(ang) * beam + 80]], { fill: PAL.ochre, fillOp: 52, bleed: .3, tex: .2, border: .1, ink: null });
    paint([[bx - 38, by], [bx + 38, by], [bx + 22, by - 134], [bx - 22, by - 134]], { wash: PAL.cream, washOp: 255, fill: PAL.ochre, fillOp: 28, tex: .5, ink: PAL.ink, sw: 1.8 });
    paint([[bx - 35, by - 20], [bx + 35, by - 20], [bx + 30, by - 48], [bx - 30, by - 48]], { wash: PAL.clayDk, washOp: 240, ink: PAL.ink, sw: 1.1 });
    paint([[bx - 28, by - 80], [bx + 28, by - 80], [bx + 25, by - 104], [bx - 25, by - 104]], { wash: PAL.clayDk, washOp: 240, ink: PAL.ink, sw: 1.1 });
    paint(rrPts(bx - 20, by - 168, 40, 32, 5), { wash: PAL.ochre, washOp: 250, fill: PAL.cream, fillOp: 70, tex: .4, ink: PAL.ink, sw: 1.4 });
    paint([[bx - 27, by - 168], [bx + 27, by - 168], [bx, by - 196]], { wash: PAL.indigo, ink: PAL.ink, sw: 1.4 });
    paint(ellPts(bx, by - 152, 11, 11, 14, 1), { wash: PAL.cream, washOp: 255, fill: PAL.ochre, fillOp: 110, ink: null });
    paint(rrPts(bx + 34, by - 26, 54, 26, 4), { wash: PAL.cream, washOp: 220, fill: PAL.clayDk, fillOp: 40, tex: .5, ink: PAL.ink, sw: 1.1 });
    paint([[bx + 28, by - 26], [bx + 94, by - 26], [bx + 61, by - 48]], { wash: PAL.clayDk, ink: PAL.ink, sw: 1.1 });
    paint(ellPts(bx - 40, by + 8, 52, 20, 16, 2), { wash: '#3A3050', ink: PAL.ink, sw: 1.2 });
    paint(ellPts(bx + 40, by + 12, 44, 16, 14, 2), { wash: '#3A3050', ink: PAL.ink, sw: 1.2 });
  }
  function spray(t, x0, y0, n = 6, s = 1) {
    for (let i = 0; i < n; i++) {
      const ph = frac(t * .9 + i * .37), x = x0 + wob(t, .5, i) * 30 * s, y = y0 - ph * 90 * s;
      paint(ellPts(x, y, (6 + hash(i) * 8) * s * (1 - ph * .5), (4 + hash(i + 3) * 5) * s, 10, 1.2), { wash: PAL.cream, washOp: 170 * (1 - ph), fill: PAL.teal, fillOp: 25, tex: .7, border: .2, ink: null });
    }
  }
  function boat(t) {
    const x = 620 + wob(t, .18) * 16, y = 780 + wob(t, .3, 2) * 10, rot = wob(t, .25) * .06;
    push(); translate(x, y); rotate(rot);
    paint([[-60, 0], [60, 0], [40, 26], [-40, 26]], { wash: '#4A3A2E', ink: PAL.ink, sw: 1.2 });
    inkLine([[0, 0], [0, -90]], 1.4, PAL.ink, 'ink', 0);
    paint([[4, -90], [64, -70], [4, -54]], { wash: PAL.cream, washOp: 220, tex: .5, ink: PAL.ink, sw: .9 });
    pop();
    inkLine([[x - 90, y + 34], [x + 90, y + 34 + Math.sin(t * 2) * 3]], .8, PAL.teal, 'inkfine', .5);
  }
  function rain(t, k = 0) {
    if (k <= 0) return;
    for (let i = 0; i < 26; i++) {
      const x = ((i * 137 + t * 260) % (W + 200)) - 100, y = ((i * 89 + t * 420) % (H + 100)) - 50;
      inkLine([[x, y], [x - 8, y + 34]], .5, '#8EA6C8', 'inkfine', 0);
    }
  }
  function fadeOut(t) {
    const k = clamp((t - 209.5) / 2.5);
    if (k > 0) paint(rectPts(-400, -400, W + 800, H + 800), { fill: '#12162E', fillOp: 255 * ease(k), bleed: .1, tex: .3, border: .1, ink: null });
  }

  chapter('costa2', 164, 212, [
    [164, (t) => {                    // 1 · general, mar en calma tensa
      camBegin(900, 620, 1.02, wob(t, .04) * .003);
      sky(t); moon(t, .9); sea(t, .8); cliff(t); lighthouse(t); rain(t, .25);
      camEnd();
    }],
    [172, (t, lt) => {                // 2 · olas contra las rocas
      camBegin(560, 760, 1.55, wob(t, .05) * .004);
      sky(t); sea(t, 1.25); cliff(t); spray(t, 260, 690, 8, 1.1); rain(t, .4);
      camEnd();
    }],
    [180, (t, lt) => {                // 3 · faro de cerca barriendo
      camBegin(360, 520, 1.5 + .05 * ease(lt / 10), wob(t, .05) * .003);
      sky(t, .3); sea(t, 1); cliff(t); lighthouse(t, 1.3); spray(t, 210, 620, 5, .8);
      camEnd();
    }],
    [190, (t, lt) => {                // 4 · el barco meciéndose
      camBegin(690, 760, 1.7, wob(t, .04) * .004);
      sky(t); sea(t, 1.15); boat(t); rain(t, .3);
      camEnd();
    }],
    [200, (t, lt) => {                // 5 · vuelta al general, se apaga
      const z = 1.06 - .05 * ease(lt / 12);
      camBegin(820 + lt * 6, 600, z, wob(t, .04) * .003);
      sky(t, ease(lt / 12)); moon(t, .9 + .1 * ease(lt / 12)); sea(t, .9); cliff(t); lighthouse(t); rain(t, .2 * (1 - ease(lt / 8)));
      camEnd();
      fadeOut(t);
    }],
  ]);
})();
