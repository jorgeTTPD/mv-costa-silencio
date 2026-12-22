// loop_acantilado: 10 s · bucle de fondo en silueta plana (blanco / negro carbón), sin degradados ni trazos.
// La silueta es la de Gemini_Generated_Image_921f1b632be1fd6f.jpeg (1:1, 1024) calcada y vectorizada en
// acantilado_data.js: no está redibujada a ojo. La cámara no se mueve y no hay cortes.
// La persona respira y se balancea; la copa del árbol y la hierba se mecen. El viento es un campo de deformación
// que vale 0 en el suelo, así que nada se despega del terreno. Frecuencias k/10 (0.1, 0.2, 0.3) → bucle sin costura.
(() => {
  const LEN = 10, INK = '#1D1D1B', BG = '#FFFFFF';
  const SRC = 1024;                                 // lado de la imagen calcada
  const S = H / SRC, OX = (W - SRC * S) / 2, OY = 0;
  // paints straight onto the output canvas (outX): no WebGL, no intermediate buffer, so 4K works in software
  const ctx = () => outX;

  // regiones animadas, en coordenadas de la imagen (1024x1024)
  const PERSON = { x0: 634, x1: 706, top: 228, base: 464 };
  const TREE = { x0: 706, x1: 938, top: 236, base: 466 };
  const GRASS = { x0: 700, x1: 940, top: 415, base: 466 };

  const inBox = (b, x, y) => x >= b.x0 && x <= b.x1 && y >= b.top && y <= b.base;
  const hOf = (b, y) => clamp((b.base - y) / (b.base - b.top), 0, 1);

  // campo de deformación: 0 en el suelo, crece hacia arriba
  function warp(x, y, t) {
    const breath = wob(t, .2), sway = wob(t, .1);
    const wind = .7 * wob(t, .3) + .3 * wob(t, .2, .25), wind2 = wob(t, .2, .5);
    let dx = 0, dy = 0;
    if (inBox(PERSON, x, y)) {
      const h = hOf(PERSON, y);
      dx += sway * 3.2 * h * h + (x - 672) * .02 * breath * h;    // balanceo + pecho que se expande
      dy += -breath * 3.4 * h;
    } else if (inBox(TREE, x, y)) {
      const h = hOf(TREE, y);
      dx += wind * 6.5 * h * h * (.82 + .22 * Math.sin(x * .18));
      dy += wind2 * 1.7 * h * h;
    } else if (inBox(GRASS, x, y)) {
      const h = hOf(GRASS, y);
      dx += wind * 4 * h * h;
    }
    return [dx, dy];
  }

  // la silueta sangra por los bordes de la imagen: se estira más allá para que no queden franjas blancas
  const spreadX = x => (x < 1 ? -320 : x > 1022 ? 1344 : x);

  LOOPS.acantilado = Object.assign((t) => {
    const c = ctx();
    c.clearRect(0, 0, W, H);
    c.fillStyle = BG; c.fillRect(0, 0, W, H);
    c.fillStyle = INK;
    c.beginPath();
    for (const loop of ACANTILADO) {
      for (let i = 0; i < loop.length; i++) {
        const x = spreadX(loop[i][0]), y = loop[i][1];
        const [dx, dy] = warp(x, y, t);
        const px = OX + (x + dx) * S, py = OY + (y + dy) * S;
        i ? c.lineTo(px, py) : c.moveTo(px, py);
      }
      c.closePath();
    }
    c.fill('evenodd');                 // los contornos interiores (claros entre hojas) quedan en blanco
  }, { len: LEN, flat: true });
})();
