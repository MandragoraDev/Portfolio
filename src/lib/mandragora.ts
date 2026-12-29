/**
 * Mandragora, el pingüino de la marca, visto con cámara térmica.
 * Donde lo tocas recupera sus colores reales.
 */
const WIDTH = 64;
const HEIGHT = 86;
const MARGIN = 8;
export const CANVAS_WIDTH = WIDTH + MARGIN * 2;
export const CANVAS_HEIGHT = HEIGHT + MARGIN + 2;

/** Color real y temperatura de cada tono. El primero es transparente. */
const TONES: [color: number, temperature: number][] = [
  [0x000000, 0], [0x18122b, 0.1], [0x2f3f85, 0.21], [0x4a62b8, 0.29], [0x7e97e6, 0.4],
  [0xb9c3ee, 0.6], [0xf4f6ff, 0.7], [0xffffff, 0.78], [0xe0455e, 0.5], [0xa32a4c, 0.38],
  [0xff7e86, 0.58], [0xf2933c, 0.55], [0xc2662a, 0.45], [0xffc27a, 0.66], [0xf08a7a, 0.5],
];

/** Dibujo por filas: una letra por tono (a = transparente) y cuántas veces se repite. */
const SPRITE = [
  "a31ba62bcba61bcba53ba6bec2ba51beb2a4bedcba4ba46bedeb2abe2d2b",
  "a2b2cba46bd3eb2ed4b2c2ba47bed4e2d5c3ba47bed10c3ba47b2ed10c3ba44b3e2bd11c",
  "beb3a39b2e4dbd11cbd2e2b2a36be3d16bd6eba34be2d27ba32be2d29ba30be2d31ba28be2",
  "d33ba26be2d34cba24be2d36cba22be2d37c2ba21bed3b13d6b13d3c2ba20be2d2b15d4b15d3c2b",
  "a19bed3b2e11b2d4b2e11b2d3c2ba19bed3b2h11b2d4b2h11b2d3c2ba18be2d3b2h11b2d4b2h11b2d3",
  "c3ba17bed4b2h11b2d4b2h11b2d3c3ba17bed4b2h4b3h4b2d4b2h4b3h4b2d3c3ba17bed4b2h3",
  "b5h3b2d4b2h3b5h3b2d3c3ba17bed4b2h2b3hb3h2b2d4b2h2b3hb3h2b2d2c4ba17bed4b2h",
  "b3h3b3hb2d4b2hb3h3b3hb2d2c4ba17bed4b2h2bh5bh2b8h2bh5bh2b2d2c4ba18bd4b2",
  "h11b2n4b2h11b2dc4ba19bed3b2h10b10h10b2dc4ba19bed3b2h9bn7m3bh9b2c5ba20bdo2b13",
  "l5m3b13o2c2ba5ba15beo3b12nl4m3b12o3c2ba4beb3a13bd3g12bl3m3bg12c4ba5bede2",
  "b3a11bd4g10bnl2m3bg10c5ba5be2d3c3ba11bd3g11blm3bg11c4ba6bed4c3ba12bd6g7",
  "bm4bg7dc6ba6be2d3c3ba13b2cd12bm2bd7c7b2a6bed4c3ba13beb31cba5be2d3c3",
  "ba13bebk30bdcba4bed4c3ba12bebk2i29jbdcba2be2d3c3ba13b2k2i30j2bc",
  "bab2ed2cdc3ba12bebki30j3bc2be3d3c3ba12be2bki29j4bdc2bd4c2bcba12",
  "bed2bj32bd2c2bd2c5ba13bed3bj30bd3c2bdc5ba13be2d4b30d5c2bc3b2a14bed7b",
  "h2g16bki4j2bd5c2bc2ba15b2ed7bhg17bki4j2bd5c2bcba15b2e2d6bh2g17bki4j2",
  "bd5c3ba15bebed7bhg18bki4j2bd5c3ba14be2bed6bh2g18bki4j2b2d4c3ba13b",
  "e2dbed6bhg19bki4j2b2d4c3ba12be2d2bed6bhg19bki4j2b2d4c3ba12bed3be",
  "d5bh2g19bki4j2bfbd3c3ba12bed3bed5bhg20bki3j3bfbd3c3ba12bed3be",
  "d5bhg20bj7bfbd3c3ba12bed3bed5bhg21bj5bf2bd2c4ba11be2d3bed5bhg22",
  "b5f3bd2c4ba11bed4bed5bhg27f3bd2c4ba11bc6bd5bhg26f4bdc4ba12bc6bed4",
  "bhg26f4bdc4ba13b7ed4bhg26f4bdc4ba20bd5bg25f4bdc4ba21bed4bhg24f4bc5",
  "ba21bed4bhg23f5bc5ba22bd5bg23f4bc5ba24bd4bhg21f5bc4ba25bed4bg20f5bc5",
  "ba26bd4bhg18f6bc4ba28bd4bg17f6bc4ba29bcd4bg15f6bc5ba30bcd4bfg11f7bc5",
  "ba31b2c2d3bf2g7f8bc5ba31bn2b2c2d2bf15bc4b2nba29bn2l3bc4b2f11b2c4bl3mba27",
  "bn2l5b2c4b2f7b2c4b2l3m3ba26bnl8b2c4b7c4b2l4m4ba27bml8mb3c9b3l4m5ba29bm12b9",
  "m11ba31b2m8b2a8b2m8b2a34b8a12b8a85",
].join("");

/** Los mismos colores de calor que usan las figuras de `thermal.ts`. */
const HEAT = [
  [0, 7, 7, 7], [0.12, 18, 18, 82], [0.24, 102, 36, 224], [0.37, 235, 51, 33],
  [0.53, 245, 135, 31], [0.67, 250, 212, 56], [0.8, 250, 242, 204], [1, 250, 242, 204],
];

const pixels: number[] = [];
for (const [, tone, count] of SPRITE.matchAll(/([a-o])(\d*)/g)) {
  for (let i = 0; i < (Number(count) || 1); i++) pixels.push(tone.charCodeAt(0) - 97);
}

function heat(value: number, channel: number) {
  const t = Math.min(1, Math.max(0, value));
  let i = 1;
  while (HEAT[i][0] < t) i++;
  const from = HEAT[i - 1];
  const to = HEAT[i];
  return from[channel] + ((to[channel] - from[channel]) * (t - from[0])) / (to[0] - from[0]);
}

export interface Mandragora {
  /** Posición del cursor dentro del lienzo, de 0 a 1. */
  point(x: number, y: number): void;
  release(): void;
  /** Los colores reales se extienden desde ese punto. */
  burst(x: number, y: number): void;
  setPaused(paused: boolean): void;
  setVisible(visible: boolean): void;
  destroy(): void;
}

interface Options {
  /** Aparece píxel por píxel, en vez de estar desde el inicio. */
  enters?: boolean;
  /** Se llama en cada cuadro; `shown` va de 0 a 1 mientras aparece. */
  onFrame?: (shown: number) => void;
}

export function createMandragora(
  canvas: HTMLCanvasElement,
  { enters = false, onFrame }: Options = {},
): Mandragora | null {
  const context = canvas.getContext("2d");
  if (!context) return null;

  const image = context.createImageData(CANVAS_WIDTH, CANVAS_HEIGHT);
  const grain = Float32Array.from({ length: 4096 }, () => Math.random());
  const color = new Float32Array(pixels.length);
  let pointer: [number, number] | null = null;
  let burst = { x: 0, y: 0, start: -100 };
  let full = false;
  let shown = enters ? 0 : 1;
  let time = 1;
  let paused = false;
  let visible = false;
  let last = 0;
  let frame = 0;

  function draw(dt: number) {
    if (!context) return;
    const { data } = image;
    data.fill(0);
    if (paused) shown = 1;
    else shown = Math.min(1, shown + dt / 1.1);

    const breath = paused ? 0 : Math.round(Math.sin(time * 1.3));
    const wave = Math.sin(time * 5) * (pointer || enters ? 1 : 0.35);
    const age = time - burst.start;
    const flicker = Math.floor(time * 9) * 37;

    for (let n = 0; n < pixels.length; n++) {
      const tone = pixels[n];
      if (!tone || grain[(n * 7) % 4096] > shown) continue;
      const x = n % WIDTH;
      const y = Math.floor(n / WIDTH);
      const rough = (grain[n % 4096] - 0.5) * 9;

      let real = full;
      if (pointer) real ||= Math.hypot(x + MARGIN - pointer[0], y + MARGIN - pointer[1]) + rough < 15;
      if (age < 2.4) real ||= Math.hypot(x + MARGIN - burst.x, y + MARGIN - burst.y) + rough < age * 110;
      const goal = real ? 1 : 0;
      color[n] += (goal - color[n]) * (paused ? 1 : 1 - Math.exp(-dt * (real ? 14 : 2)));

      // La aleta derecha saluda.
      const lift = x > 51 && y > 32 && y < 53 ? Math.round(((x - 51) / 12) * 2.6 * wave) : 0;
      const row = y + MARGIN + breath + lift;
      if (row < 0 || row >= CANVAS_HEIGHT) continue;

      const [rgb, temperature] = TONES[tone];
      const value =
        temperature * (0.4 + 0.6 * shown) +
        0.07 * Math.cos((x - 30) / 16) * Math.cos((y - 52) / 26) +
        0.025 * Math.sin(y * 0.16 - time * 1.4 + x * 0.05) +
        (grain[(n + flicker) % 4096] - 0.5) * 0.05;
      const at = (row * CANVAS_WIDTH + x + MARGIN) * 4;
      for (let c = 0; c < 3; c++) {
        const warm = heat(value, c + 1);
        data[at + c] = warm + (((rgb >> (16 - c * 8)) & 255) - warm) * color[n];
      }
      data[at + 3] = 255;
    }
    context.putImageData(image, 0, 0);
    onFrame?.(shown);
  }

  function loop(now: number) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    time += dt;
    draw(dt);
    frame = requestAnimationFrame(loop);
  }

  function update() {
    cancelAnimationFrame(frame);
    if (!visible) return;
    if (paused) return draw(0);
    last = performance.now();
    frame = requestAnimationFrame(loop);
  }

  /** Con el movimiento en pausa solo se redibuja cuando algo cambia. */
  const still = () => {
    if (paused && visible) draw(0);
  };

  return {
    point(x, y) {
      pointer = [x * CANVAS_WIDTH, y * CANVAS_HEIGHT];
      still();
    },
    release() {
      pointer = null;
      still();
    },
    burst(x, y) {
      if (paused) full = !full;
      else burst = { x: x * CANVAS_WIDTH, y: y * CANVAS_HEIGHT, start: time };
      still();
    },
    setPaused(value) {
      paused = value;
      full = false;
      update();
    },
    setVisible(value) {
      visible = value;
      update();
    },
    destroy() {
      cancelAnimationFrame(frame);
    },
  };
}
