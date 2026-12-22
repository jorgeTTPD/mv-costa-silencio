// loop_reflejo: 10 s · «El reflejo» — un busto de espaldas ante un espejo negro, en una sola escena y con la cámara fija.
// De la letra: "I'm a saint, and I'm a sinner / I'm real and the pretender". El cuarto está a la luz de una ventana
// fuera de cuadro; el cristal es un negro sin fondo y el reflejo es lo único claro que hay dentro: un dibujo, no una
// persona. Lo único que se mueve es la respiración (2 ciclos), la luz (1 ciclo) y un halo de oro roto que pasa del
// reflejo a la figura y vuelve (1 ciclo). Todas las frecuencias son k/10: el bucle cierra sin costura.
(() => {
  const LEN = 10;
  const FLOOR_Y = 1150;
  const A = [700, 646, 152];      // cabeza real: de espaldas, 3/4 hacia el espejo
  const B = [1200, 620, 146];     // cabeza en el espejo: perfil, mirando a la figura

  const C = {
    wall: '#F1E7D1', wallWarm: '#E7C79B', wallShade: '#C6B39C', wallDeep: '#A9937E',
    frameD: '#3A2A2A', frameM: '#5A4032', frameL: '#8A6440', gold: '#C9902C', goldHi: '#F0C860',
    glass: '#0A0C16', face: '#EADCC0', faceShade: '#C0A987', ink: '#2B2233',
    bustD: '#1B1B33', bustM: '#2A2946', rim: '#E8A87C', rimHi: '#FFD9B4',
    floor: '#4A3730', floorD: '#33241F',
  };

  // perfil izquierdo, normalizado (x derecha, y abajo), origen en el centro de la cabeza
  const PROF = [
    [10, -158], [-40, -150], [-78, -118], [-96, -70], [-100, -40],
    [-90, -30], [-104, -12], [-118, 14], [-104, 21],
    [-96, 30], [-105, 40], [-96, 49],
    [-100, 63], [-88, 80], [-62, 100], [-30, 118], [10, 132],
    [46, 150], [70, 150], [86, 120], [96, 40], [96, -40], [78, -120],
  ];
  const prof = (cx, cy, s, j = 0) => PROF.map(([x, y]) => [cx + x * s + jit(j), cy + y * s + jit(j)]);
  const archPts = (cx, w, yTop, yBot, j = 0) => {
    const r = w / 2, p = [];
    for (let i = 0; i <= 16; i++) { const a = Math.PI + i / 16 * Math.PI; p.push([cx + Math.cos(a) * r + jit(j), yTop + r + Math.sin(a) * r + jit(j)]); }
    p.push([cx + r + jit(j), yBot + jit(j)], [cx - r + jit(j), yBot + jit(j)]);
    return p;
  };
  const archLine = (cx, r, yTop, yBot) => {
    const p = []; for (let i = 0; i <= 16; i++) { const a = Math.PI + i / 16 * Math.PI; p.push([cx + Math.cos(a) * r, yTop + r + Math.sin(a) * r]); }
    p.push([cx + r, yBot], [cx - r, yBot]); return p;
  };

  // ---------- pared: papel y agua, con la luz de la ventana entrando por la izquierda ----------
  function wall(t) {
    paint(rectPts(-400, -400, W + 800, H + 800), { wash: C.wall, washOp: 255, fill: PAL.paper, fillOp: 40, bleed: .04, tex: .7, border: .2, ink: null });
    const lx = 120 + wob(t, .1) * 20;                 // la luz respira una vez por bucle
    for (let i = 0; i < 4; i++) {
      const k = 1 - i * .18;
      paint(ellPts(lx + 40 * i, 500 + 30 * i, 560 * k, 720 * k, 18, 36), { wash: C.wallWarm, washOp: 42, bleed: .5, ink: null });
    }
    // sombra hacia el lado del espejo y el suelo: el cuarto se cierra
    paint([[1240, -200], [W + 400, -200], [W + 400, H + 300], [1000, H + 300]], { wash: C.wallShade, washOp: 64, fill: C.wallDeep, fillOp: 14, bleed: .4, tex: .5, border: .2, ink: null });
    paint(ellPts(1700, 1500, 700, 460, 20, 30), { wash: C.wallDeep, washOp: 40, ink: null });
    // floraciones de acuarela: manchas apenas más oscuras
    paint(ellPts(520, 250, 420, 300, 18, 34), { wash: C.wallShade, washOp: 26, bleed: .5, ink: null });
    paint(ellPts(300, 1050, 380, 260, 18, 30), { wash: C.wallWarm, washOp: 26, bleed: .5, ink: null });
  }

  // ---------- espejo: madera, oro y un negro sin fondo ----------
  function mirror(t) {
    const cx = B[0], w = 556, yTop = 232, yBot = FLOOR_Y + 6;
    paint(archPts(cx, w, yTop, yBot, 3), { wash: C.frameM, washOp: 255, fill: C.frameD, fillOp: 90, bleed: .03, tex: .6, border: .4, ink: C.ink, sw: 2.2 });
    paint(archPts(cx, w - 24, yTop + 12, yBot - 10, 2), { wash: C.frameD, washOp: 255, ink: null });
    inkLine(archLine(cx, w / 2 - 12, yTop + 12, yBot - 10), 2, C.frameL, 'ink', .2);
    inkLine(archLine(cx, w / 2 - 30, yTop + 30, yBot - 26), .8, mixCol(C.gold, C.frameL, .5), 'inkfine', .2);
    // el cristal: negro, sin reflejo de la habitación
    paint(archPts(cx, w - 54, yTop + 28, yBot - 24, 2), { wash: C.glass, washOp: 255, fill: '#05060E', fillOp: 90, bleed: .02, tex: .5, border: .3, ink: null });
    // un hilo de luz fría en el borde del cristal, del lado de la ventana
    inkLine(archLine(cx, w / 2 - 26, yTop + 28, yBot - 24).slice(0, 12), 1.1, '#8E9AC4', 'inkfine', .2);
  }

  // ---------- el reflejo: lo único claro dentro del negro ----------
  function reflection(t) {
    const [cx, cy, r] = B, s = r / 150;
    const br = wob(t, .2, .5) * 4;                 // respira en contrafase: no es la misma persona
    // hombros: apenas se adivinan en el negro
    paint([[cx - 196, yBotOf()], [cx - 168, 900], [cx - 96, 828 + br], [cx + 96, 828 + br], [cx + 172, 904], [cx + 200, yBotOf()]],
      { wash: '#0D1020', washOp: 255, fill: '#151B33', fillOp: 70, bleed: .05, tex: .4, border: .3, ink: null });
    // el que no es: un segundo perfil detrás, que aparece y se va una vez por bucle
    const ghost = .5 + .5 * wob(t, .1, .25);
    paint(prof(cx - 26, cy + 10, s * 1.04, 6), { fill: '#9C8F7C', fillOp: 24 + 62 * ghost, bleed: .12, tex: .35, border: .2, ink: null });
    // cuello del reflejo
    paint([[cx - 18 * s, cy + 112 * s], [cx + 78 * s, cy + 108 * s], [cx + 96 * s, 842], [cx - 40 * s, 842]],
      { fill: C.faceShade, fillOp: 120, bleed: .2, tex: .5, border: .3, ink: C.ink, sw: 1.2 });
    // el reflejo, dibujado como un dibujo: claro, con línea
    paint(prof(cx, cy + br * .6, s, 4), { wash: C.face, washOp: 255, fill: PAL.cream, fillOp: 70, bleed: .06, tex: .5, border: .3, ink: C.ink, sw: 1.8 });
    // sombra de la mandíbula: el perfil tiene volumen
    paint([[cx - 86 * s, cy + 74 * s], [cx - 44 * s, cy + 108 * s], [cx + 6 * s, cy + 126 * s], [cx + 62 * s, cy + 120 * s],
           [cx + 70 * s, cy + 86 * s], [cx + 8 * s, cy + 98 * s], [cx - 42 * s, cy + 78 * s]],
      { fill: C.faceShade, fillOp: 110, bleed: .3, tex: .5, border: .3, ink: null });
    // oreja
    inkLine(ellPts(cx + 46 * s, cy + 6 * s, 15 * s, 26 * s, 12, 1.5), 1.2, C.ink, 'inkfine', .45);
    // ceja, ojo cerrado, aleta de la nariz, boca
    inkLine([[cx - 92 * s, cy - 64 * s], [cx - 68 * s, cy - 68 * s], [cx - 44 * s, cy - 58 * s]], 2.6, C.ink, 'ink', .45);
    inkLine([[cx - 84 * s, cy - 36 * s], [cx - 64 * s, cy - 43 * s], [cx - 44 * s, cy - 35 * s]], 1.8, C.ink, 'ink', .5);
    inkLine([[cx - 80 * s, cy - 30 * s], [cx - 62 * s, cy - 36 * s], [cx - 46 * s, cy - 29 * s]], .7, C.ink, 'inkfine', .5);
    inkLine([[cx - 106 * s, cy + 12 * s], [cx - 94 * s, cy + 15 * s], [cx - 86 * s, cy + 9 * s]], 1.2, C.ink, 'inkfine', .4);
    inkLine([[cx - 100 * s, cy + 41 * s], [cx - 82 * s, cy + 42 * s]], 1.4, C.ink, 'ink', .35);
    // la luz de la ventana en la frente y la nariz
    inkLine(prof(cx, cy + br * .6, s, 0).slice(1, 11), 1.6, mixCol(C.face, PAL.cream, .6), 'inkfine', .3);
  }
  const yBotOf = () => FLOOR_Y - 6;

  // ---------- suelo ----------
  function floor(t) {
    paint(rectPts(-200, FLOOR_Y, W + 400, H - FLOOR_Y + 300), { wash: C.floor, washOp: 255, fill: C.floorD, fillOp: 70, bleed: .03, tex: .7, border: .3, ink: null });
    paint([[-200, FLOOR_Y], [620, FLOOR_Y], [620, FLOOR_Y + 30], [-200, FLOOR_Y + 44]], { wash: C.wallWarm, washOp: 60, ink: null });
    inkLine([[-200, FLOOR_Y], [W + 200, FLOOR_Y + wob(t, .1) * 2]], 1.4, '#6A5348', 'inkfine', .2);
    paint(ellPts(260, FLOOR_Y + 60, 340, 30, 18, 8), { wash: C.rim, washOp: 26, ink: null });
  }

  // ---------- la figura: silueta oscura, luz de ventana por el borde ----------
  function bust(t) {
    const [cx, cy, r] = A, s = r / 152;
    const br = wob(t, .2) * 5;                    // respiración: dos ciclos por bucle
    paint([[-40, H + 300], [30, 1096], [140, 1004], [290, 944 + br], [420, 910 + br], [540, 894 + br],
           [660, 888 + br], [790, 900 + br], [880, 936], [960, 1006], [1020, H + 300]],
      { wash: C.bustD, washOp: 255, fill: PAL.ink, fillOp: 70, bleed: .04, tex: .7, border: .35, ink: C.ink, sw: 1.8 });
    // la espalda no es un plano: el lado de la ventana se aclara
    paint([[-40, H + 300], [30, 1096], [140, 1004], [290, 944 + br], [420, 910 + br], [470, 880], [380, 1180], [230, H + 300]],
      { wash: C.bustM, washOp: 90, bleed: .3, tex: .6, border: .2, ink: null });
    // el hombro izquierdo recibe la luz: una franja, no una mancha
    paint([[30, 1096], [140, 1004], [290, 944 + br], [420, 910 + br], [426, 944 + br], [292, 978 + br], [148, 1040], [60, 1130]],
      { fill: C.rim, fillOp: 85, bleed: .25, tex: .6, border: .25, ink: null });
    inkLine([[56, 1090], [140, 1008], [290, 948 + br], [418, 914 + br]], 2.2, C.rimHi, 'ink', .4);
    // pliegues de la tela
    for (let i = 0; i < 7; i++) {
      const x0 = 120 + i * 118, y0 = 1014 + i * 16;
      inkLine([[x0, y0 + 70], [x0 + 40, y0 + 18], [x0 + 88, y0 - 26]], .8, '#33324F', 'inkfine', .6);
    }
    // cuello
    paint([[618, 822], [658, 758], [762, 754], [806, 822], [800, 906], [624, 910]],
      { wash: C.bustM, washOp: 255, fill: PAL.ink, fillOp: 60, bleed: .05, tex: .6, border: .3, ink: null });
    paint([[752, 762], [806, 822], [800, 906], [754, 906]], { wash: '#141530', washOp: 200, ink: null });
    // cráneo de espaldas: no un círculo, una nuca
    const head = [[cx - r * .18, cy - r * 1.06], [cx + r * .52, cy - r * .94], [cx + r * .9, cy - r * .38],
                  [cx + r * .96, cy + r * .22], [cx + r * .76, cy + r * .78], [cx + r * .4, cy + r * 1.02],
                  [cx - r * .16, cy + r * 1.06], [cx - r * .68, cy + r * .9], [cx - r * .96, cy + r * .38],
                  [cx - r * 1.0, cy - r * .28], [cx - r * .76, cy - r * .86]];
    paint(head, { wash: C.bustD, washOp: 255, fill: PAL.ink, fillOp: 70, bleed: .05, tex: .6, border: .35, ink: C.ink, sw: 1.8 });
    // pelo: masa oscura sobre la coronilla, con la línea del nacimiento en la nuca
    paint([[cx - r * .9, cy - r * .5], [cx - r * .5, cy - r * 1.02], [cx + r * .3, cy - r * 1.0], [cx + r * .8, cy - r * .5],
           [cx + r * .6, cy - r * .1], [cx + r * .1, cy - r * .24], [cx - r * .4, cy - r * .1], [cx - r * .8, cy + r * .2]],
      { wash: '#111226', washOp: 255, fill: '#0C0D1C', fillOp: 110, bleed: .08, tex: .6, border: .3, ink: null });
    for (let i = 0; i < 10; i++) {
      const a = -2.7 + i * .3, r0 = r * .42, r1 = r * (1.0 + .05 * Math.sin(i * 2.1));
      inkLine([[cx + Math.cos(a) * r0, cy + Math.sin(a) * r0 * 1.05 - 30],
               [cx + Math.cos(a + .14) * r1, cy + Math.sin(a + .14) * r1 * 1.05 - 10]], .8, i % 3 ? '#3A3A5E' : '#4C4C78', 'inkfine', .5);
    }
    // borde iluminado del cráneo y del hombro: luz de ventana, cálida y fina
    inkLine([[cx - r * .70, cy - r * .84], [cx - r * .96, cy - r * .26], [cx - r * .88, cy + r * .34], [cx - r * .58, cy + r * .82]], 2.4, C.rim, 'ink', .4);
    inkLine([[cx - r * .72, cy - r * .80], [cx - r * .94, cy - r * .24], [cx - r * .86, cy + r * .30]], 1, C.rimHi, 'inkfine', .4);
    // la nariz y la oreja asoman a la derecha: mira al espejo
    paint([[cx + r * .9, cy - r * .1], [cx + r * 1.16, cy + r * .2], [cx + r * .88, cy + r * .3]], { fill: '#0C0D1C', fillOp: 120, bleed: .1, tex: .4, border: .2, ink: null });
    inkLine(ellPts(cx + r * .58, cy + r * .06, 16, 28, 14, 2), .9, '#3A3A5E', 'inkfine', .4);
  }

  // ---------- el halo que no sabe de quién es ----------
  function halo(t) {
    const k = .5 - .5 * Math.cos(TAU * t / LEN);           // 0 → 1 → 0 en un bucle exacto
    const x = lerp(B[0], A[0], k), y = lerp(B[1] - 214, A[1] - 236, k) - 80 * Math.sin(Math.PI * k);
    const rot = TAU * t / LEN, r = 108, gap = 1.25;
    paint(ellPts(x, y, r * 1.5, r * 1.5, 18, 9), { fill: C.goldHi, fillOp: 40, bleed: .5, tex: .2, border: .1, ink: null });
    const pts = [];
    for (let i = 0; i <= 26; i++) { const a = rot + gap / 2 + i / 26 * (TAU - gap); pts.push([x + Math.cos(a) * r, y + Math.sin(a) * r * .93]); }
    inkLine(pts, 3.4, mixCol(C.gold, C.ink, .5), 'ink', .3);     // la sombra del oro: lo hace legible sobre el papel
    inkLine(pts, 2.4, C.gold, 'ink', .3);
    inkLine(pts, 1, C.goldHi, 'inkfine', .3);
  }

  LOOPS.reflejo = Object.assign((t) => {
    wall(t); mirror(t); reflection(t); floor(t); bust(t); halo(t);
  }, { len: LEN });
})();
