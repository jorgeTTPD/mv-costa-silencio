// c01_costa: 0–5 s · La costa de noche en dos planos (plano general → primer plano del faro)
// con transición de iris: cierra sobre el mar al final del plano A y abre en el plano B.
(() => {
  const SKY_TOP = '#1F2550', SKY_MID = '#2F3C7A', SEA_DK = '#1E2A52', SEA_LT = '#3A9C98';
  const HORIZON = 610;
  const P = [700, 300];                       // punto de pantalla donde cierra/abre el iris

  function sky() {
    paint(rectPts(-400, -400, W + 800, HORIZON + 400), { wash: SKY_TOP, washOp: 255, fill: PAL.indigo, fillOp: 90, bleed: .06, tex: .7, border: .2, ink: null });
    paint(rectPts(-400, -400, W + 800, HORIZON + 400), { wash: SKY_MID, washOp: 90, fill: PAL.violet, fillOp: 30, bleed: .2, tex: .6, border: .1, ink: null });
  }
  function moon(t) {
    const x = 1460, y = 190, r = 74;
    paint(ellPts(x, y, r * 2.4, r * 2.4, 26, 8), { fill: PAL.cream, fillOp: 26, bleed: .4, tex: .2, border: .1, ink: null });
    paint(ellPts(x, y, r, r, 22, 2), { wash: PAL.cream, washOp: 235, fill: PAL.ochre, fillOp: 18, bleed: .12, tex: .4, border: .2, ink: null });
    paint(ellPts(x - 20, y - 8, 16, 12, 12, 1.5), { fill: PAL.ochre, fillOp: 35, bleed: .3, ink: null });
    paint(ellPts(x + 22, y + 18, 10, 9, 10, 1.2), { fill: PAL.ochre, fillOp: 28, bleed: .3, ink: null });
  }
  function sea(t) {
    paint([[-400, HORIZON], [W + 400, HORIZON], [W + 400, H + 500], [-400, H + 500]], { wash: SEA_DK, washOp: 255, fill: PAL.indigo, fillOp: 80, bleed: .05, tex: .8, border: .3, ink: null });
    paint([[-400, HORIZON + 160], [W + 400, HORIZON + 160], [W + 400, H + 500], [-400, H + 500]], { wash: SEA_LT, washOp: 60, fill: PAL.teal, fillOp: 30, bleed: .2, tex: .6, border: .1, ink: null });
    for (let i = 0; i < 6; i++) {
      const y0 = HORIZON + 40 + i * 52 + wob(t, .22 + i * .03, i) * 8, amp = 5 + i * 1.6 + pulse(t) * (2 + i * .6);
      const pts = [];
      for (let k = 0; k <= 10; k++) pts.push([-80 + k * (W + 160) / 10, y0 + Math.sin(k * .8 + t * (1.1 + i * .1) + i) * amp]);
      inkLine(pts, .7 + i * .05, i % 3 ? PAL.teal : '#9FB9D8', 'inkfine', .6);
    }
    for (let i = 0; i < 6; i++) {
      const y0 = HORIZON + 30 + i * 34, ww = 90 - i * 10 + wob(t, .9, i) * 14;
      inkLine([[1460 - ww, y0], [1460 + ww, y0 + wob(t, .5, i) * 3]], 1, PAL.cream, 'inkfine', .5);
    }
  }
  function cliff(t) {
    const pts = [[-420, H + 300], [-420, 520], [-60, 470 + wob(t, .12) * 6], [120, 560], [230, 700], [260, H + 300]];
    paint(pts, { wash: '#2A2340', washOp: 250, fill: PAL.ink, fillOp: 120, bleed: .05, tex: .8, border: .5, ink: PAL.ink, sw: 1.4 });
    for (let i = 0; i < 3; i++) {
      const y0 = 620 + i * 60;
      inkLine([[150 + i * 12, y0], [230 + i * 6 + wob(t, .2, i) * 4, y0 + 40]], .6, '#9C8FB0', 'inkfine', .6);
    }
  }
  function lighthouse(t) {
    const bx = 30, by = 512;
    const ang = -0.5 + Math.sin(t * .8) * .5, beam = 540;
    // halo de la linterna
    paint(ellPts(bx, by - 150, 70, 70, 20, 6), { fill: PAL.ochre, fillOp: 55, bleed: .5, tex: .2, border: .1, ink: null });
    paint(ellPts(bx, by - 150, 32, 32, 16, 3), { fill: PAL.cream, fillOp: 85, bleed: .4, tex: .2, border: .1, ink: null });
    // haz doble
    paint([[bx, by - 147], [bx + Math.cos(ang) * beam, by - 147 + Math.sin(ang) * beam - 70], [bx + Math.cos(ang) * beam, by - 147 + Math.sin(ang) * beam + 70]], { fill: PAL.ochre, fillOp: 48, bleed: .3, tex: .2, border: .1, ink: null });
    paint([[bx, by - 147], [bx - Math.cos(ang) * beam * .6, by - 147 - Math.sin(ang) * beam * .6 - 40], [bx - Math.cos(ang) * beam * .6, by - 147 - Math.sin(ang) * beam * .6 + 40]], { fill: PAL.ochre, fillOp: 28, bleed: .3, tex: .2, border: .1, ink: null });
    // torre más alta y con más contraste
    paint([[bx - 38, by], [bx + 38, by], [bx + 22, by - 134], [bx - 22, by - 134]], { wash: PAL.cream, washOp: 255, fill: PAL.ochre, fillOp: 28, tex: .5, ink: PAL.ink, sw: 1.8 });
    paint([[bx - 35, by - 20], [bx + 35, by - 20], [bx + 30, by - 48], [bx - 30, by - 48]], { wash: PAL.clayDk, washOp: 240, ink: PAL.ink, sw: 1.1 });
    paint([[bx - 28, by - 80], [bx + 28, by - 80], [bx + 25, by - 104], [bx - 25, by - 104]], { wash: PAL.clayDk, washOp: 240, ink: PAL.ink, sw: 1.1 });
    paint(rrPts(bx - 20, by - 168, 40, 32, 5), { wash: PAL.ochre, washOp: 250, fill: PAL.cream, fillOp: 70, tex: .4, ink: PAL.ink, sw: 1.4 });
    paint([[bx - 27, by - 168], [bx + 27, by - 168], [bx, by - 196]], { wash: PAL.indigo, ink: PAL.ink, sw: 1.4 });
    paint(ellPts(bx, by - 152, 11, 11, 14, 1), { wash: PAL.cream, washOp: 255, fill: PAL.ochre, fillOp: 110, ink: null });
    // casita del farero y rocas
    paint(rrPts(bx + 34, by - 26, 54, 26, 4), { wash: PAL.cream, washOp: 220, fill: PAL.clayDk, fillOp: 40, tex: .5, ink: PAL.ink, sw: 1.1 });
    paint([[bx + 28, by - 26], [bx + 94, by - 26], [bx + 61, by - 48]], { wash: PAL.clayDk, ink: PAL.ink, sw: 1.1 });
    paint(ellPts(bx - 40, by + 8, 52, 20, 16, 2), { wash: '#3A3050', ink: PAL.ink, sw: 1.2 });
    paint(ellPts(bx + 40, by + 12, 44, 16, 14, 2), { wash: '#3A3050', ink: PAL.ink, sw: 1.2 });
  }
  function foam(t) {
    for (let i = 0; i < 4; i++) {
      const x = 190 + i * 90 + wob(t, .4, i) * 16, y = 720 + i * 34 + Math.sin(t * 1.2 + i) * 6;
      paint(ellPts(x, y, 40 + hash(i) * 26, 7, 14, 1.6), { wash: PAL.cream, washOp: 150, fill: PAL.teal, fillOp: 20, tex: .6, border: .2, ink: null });
    }
  }
  function birds(t) {
    for (let i = 0; i < 3; i++) {
      const x = 300 + i * 130 + t * (14 + i * 3), y = 260 + i * 36 + Math.sin(t + i) * 8;
      const f = Math.sin(t * 3 + i) * 8;
      inkLine([[x - 14, y + f], [x, y], [x + 14, y + f]], .9, PAL.ink, 'inkfine', .4);
    }
  }
  function boat(t) {
    const x = 620 + wob(t, .15) * 10, y = 780;
    paint([[x - 60, y], [x + 60, y], [x + 40, y + 26], [x - 40, y + 26]], { wash: '#4A3A2E', ink: PAL.ink, sw: 1.2 });
    inkLine([[x, y], [x, y - 90]], 1.4, PAL.ink, 'ink', 0);
    paint([[x + 4, y - 90], [x + 64, y - 70], [x + 4, y - 54]], { wash: PAL.cream, washOp: 220, tex: .5, ink: PAL.ink, sw: .9 });
    inkLine([[x - 70, y + 30], [x + 70, y + 30 + Math.sin(t * 2) * 3]], .8, PAL.teal, 'inkfine', .5);
  }

  chapter('costa', 0, 5, [
    [0, (t) => {                       // plano A: general, cámara lenta; iris cierra al final
      camBegin(900, 600, 1 + .03 * ease(t / 2.5), wob(t, .05) * .004);
      sky(); moon(t); sea(t); birds(t); cliff(t); lighthouse(t); foam(t);
      camEnd();
      if (t > 1.9) iris(P[0], P[1], lerp(1300, 4, ease((t - 1.9) / .6)), PAL.ink);
    }],
    [2.5, (t, lt) => {                 // plano B: primer plano del faro; iris abre
      camBegin(350, 560, 1.5 + .06 * ease(lt / 2.5), wob(t, .06) * .003);
      sky(); sea(t); cliff(t); lighthouse(t); foam(t); boat(t);
      camEnd();
      if (lt < .5) iris(P[0], P[1], lerp(4, 1300, ease(lt / .5)), PAL.ink);
    }],
  ]);
})();
