/**
 * Figuras térmicas dibujadas con WebGL.
 * `band`: franja de la portada; cerca del cursor se vuelve un tejido de aguayo. `mass`: mancha de calor sin forma fija. `wave`: onda.
 * `halo`: calor que sale de un rectángulo centrado, para poner detrás de una foto.
 * `trail`: onda que empieza fría y termina caliente; va en la dirección más larga del lienzo.
 */
export type ThermalShape = "band" | "mass" | "wave" | "halo" | "trail";

const SHAPE_ID: Record<ThermalShape, number> = { band: 0, mass: 1, wave: 2, halo: 3, trail: 4 };
const MAX_PIXELS = 1_600_000;
const BACKGROUND = "vec3(.027)";

const VERTEX = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";

const FRAGMENT = `
precision highp float;
uniform vec2 uSize;     // tamaño en píxeles
uniform float uTime;
uniform float uShape;
uniform float uSeed;    // cambia en cada visita
uniform float uGrain;   // tamaño del grano
uniform float uCool;    // 0 caliente, 1 apagada
uniform float uReveal;  // 0 figura, 1 imagen de fondo
uniform vec3 uPointer;  // x, y, fuerza
uniform vec2 uPulse;    // x, momento de inicio

float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
// Azar por celda, solo con enteros: con decimales, cada GPU redondea a su manera y la curva da un salto.
float wrap(float n){return n-169.*floor((n+.5)/169.);}
float scramble(float n){return wrap((26.*n+1.)*n);}
float cell(vec2 i){return scramble(wrap(scramble(wrap(i.x))+wrap(i.y)))/168.;}
float noise(vec2 p){
  vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);
  return mix(mix(cell(i),cell(i+vec2(1,0)),f.x),mix(cell(i+vec2(0,1)),cell(i+vec2(1,1)),f.x),f.y);
}
vec3 stop(vec3 from,vec3 to,float a,float b,float t){return mix(from,to,smoothstep(a,b,t));}

// Un borde se enfría despacio (azul, violeta) y el otro corta seco.
vec3 heat(float t){
  vec3 c=${BACKGROUND};
  c=stop(c,vec3(.07,.07,.32),0.,.13,t);
  c=stop(c,vec3(.40,.14,.88),.10,.25,t);
  c=stop(c,vec3(.92,.20,.13),.23,.38,t);
  c=stop(c,vec3(.96,.53,.12),.36,.54,t);
  c=stop(c,vec3(.98,.83,.22),.52,.68,t);
  c=stop(c,vec3(.98,.95,.80),.66,.80,t);
  c=stop(c,vec3(.95,.45,.10),.81,.90,t);
  c=stop(c,vec3(.45,.06,.10),.88,.95,t);
  return stop(c,${BACKGROUND},.93,1.,t);
}

float pulseAt(float d){
  float age=uTime-uPulse.y;
  if(age<0.||age>4.)return 0.;
  return .07*sin(d*20.-age*6.)*exp(-age*1.1)*smoothstep(0.,.25,age)*(1.-smoothstep(age*.6,age*.6+.2,d));
}

float baseCurve(float x,float ratio){
  float wobble=noise(vec2(x*3.+uSeed,uTime*.12))-.5;
  if(uShape<.5){
    float drop=mix(.50,.04,smoothstep(.85,1.25,ratio)); // en vertical no baja, para no tapar el nombre
    return .31+.05*sin(x*6.5+.4+uTime*.35)+.02*sin(x*13.-uTime*.5)+.05*wobble+drop*smoothstep(.56,1.02,x);
  }
  return .53+.11*sin(x*6.3+uSeed+uTime*.4)+.04*sin(x*14.-uTime*.55)+.2*wobble;
}

float curve(float x,float ratio){
  float c=baseCurve(x,ratio);
  bool band=uShape<.5;
  // Cerca del nombre y del menú la franja apenas se mueve, para que se lean.
  float delta=uPointer.y-baseCurve(uPointer.x,ratio);
  float limit=band?mix(.05,.24,smoothstep(.45,.85,uPointer.x))*(1.-.7*smoothstep(.85,1.25,ratio)):.26;
  if(band&&delta<0.)limit*=.6;
  float dx=x-uPointer.x;
  c+=limit*delta/(limit+abs(delta))*exp(-dx*dx/.02)*uPointer.z;
  float px=x-uPulse.x;
  return c+pulseAt(sqrt(px*px+.004)-.063)*(band?mix(.35,1.,smoothstep(.45,.85,x))*mix(1.,.4,smoothstep(.85,1.25,ratio)):1.3);
}

// Cuánto se ha tejido en este punto: alrededor del cursor y una pasada al entrar.
float wovenAt(vec2 p,float ratio){
  float tall=smoothstep(.85,1.25,ratio);
  float near=1.-smoothstep(.35,1.,length((p-uPointer.xy)*vec2(1.,ratio))/mix(.21,.40,tall));
  float pass=(p.x-(uTime-3.)*.42)/mix(.13,.22,tall);
  return max(near*uPointer.z,exp(-pass*pass)*step(uTime,8.));
}

// Aguayo: franjas de hilos con zigzags y rombos escalonados. 'u' cruza la franja y 'across' es lo mismo sin dividir.
vec3 aguayo(vec3 color,vec2 p,float u,float across,float slope,float ratio,float woven){
  const float ROWS=44.;
  // Largo recorrido sobre la franja, para que los motivos no se estiren en la bajada.
  float along=across*ratio*slope*ratio/sqrt(1.+slope*slope*ratio*ratio),drop=mix(.50,.04,smoothstep(.85,1.25,ratio));
  for(int i=0;i<12;i++){
    float x=p.x*(float(i)+.5)/12.,k=clamp((x-.56)/.46,0.,1.);
    float s=(.325*cos(x*6.5+.4)+drop*6.*k*(1.-k)/.46)*ratio;
    along+=sqrt(1.+s*s)*p.x/12.;
  }
  vec2 cell=vec2(along*ROWS/(mix(.37,.30,smoothstep(.85,1.25,ratio))*ratio),u*ROWS),id=floor(cell),f=fract(cell);
  float col=id.x,row=id.y;
  vec3 thread=heat((row+.5)/ROWS);
  if(row>6.5&&row<11.5&&abs(abs(mod(col,8.)-4.)-(row-7.))<.5)thread=vec3(.98,.83,.22);
  if(row>14.5&&row<27.5){
    float k=abs(mod(col,14.)-7.)+abs(row-21.);
    if(k>4.5&&k<7.5)thread=vec3(.36,.12,.80);
    else if(k<1.5)thread=vec3(.98,.95,.80);
    else if(k<3.5)thread=vec3(.45,.06,.10);
  }
  if(row>29.5&&row<34.5&&abs(mod(col,10.)-5.)<row-29.)thread=vec3(.92,.20,.13);
  if(abs(row-13.)<.5||abs(row-28.)<.5)thread=vec3(.07,.05,.20);
  // Cada puntada es un hilo en diagonal con sombra a los lados.
  float stitch=abs(fract(f.y+(mod(col,2.)<1.?f.x:1.-f.x)*.5)-.5)*2.;
  thread*=.72+.36*(1.-stitch)*smoothstep(0.,.2,min(f.x,1.-f.x));
  return mix(color,thread,smoothstep(0.,.22,woven-.08-.55*hash(id+.5)));
}

void main(){
  vec2 p=gl_FragCoord.xy/uSize;p.y=1.-p.y;
  float ratio=uSize.y/uSize.x,u,across=0.;

  if(uShape>3.5){
    // En vertical se intercambian los ejes: s.x avanza y s.y la cruza.
    bool tall=ratio>1.;
    vec2 s=tall?p.yx:p,m=tall?uPointer.yx:uPointer.xy;
    float thin=tall?1./ratio:ratio,wobble=noise(vec2(s.x*4.+uSeed,uTime*.12))-.5;
    float c=.5+.09*sin(s.x*9.+uSeed+uTime*.4)+.03*sin(s.x*19.-uTime*.55)+.12*wobble;
    float dx=s.x-m.x,delta=m.y-c,age=uTime-uPulse.y;
    c+=.1*delta/(.1+abs(delta))*exp(-dx*dx/.01)*uPointer.z;
    if(age>0.&&age<4.)c+=.05*sin(s.x*30.-age*7.)*exp(-age*1.3)*smoothstep(0.,.25,age);
    float slope=(.81*cos(s.x*9.+uSeed+uTime*.4)+.57*cos(s.x*19.-uTime*.55))*thin;
    float width=mix(.24,.52,s.x)*(.86+.28*noise(vec2(s.x*5.-uTime*.1,uSeed+4.)));
    u=(s.y-c)/sqrt(1.+slope*slope)/width+.5;
    // Empieza en punta. En horizontal sale de la pantalla; en vertical también termina en punta.
    float tip=tall?smoothstep(1.,.82,s.x):1.;
    u=clamp((u-.5)/max(tip,.01)+.5,0.,1.);
    u=(u<.8?u:(1.-u)*4.)*mix(.3,1.,min(1.,s.x*1.15))*smoothstep(0.,.05,s.x)*smoothstep(0.,.3,tip);
  }else if(uShape>2.5){
    // El rectángulo ocupa el centro y deja un margen del 15 % en cada lado.
    vec2 outside=max(abs(p-.5)-.347,0.)*vec2(1.,ratio);
    vec2 q=p*vec2(1.,ratio),near=(p-uPointer.xy)*vec2(1.,ratio);
    float n=noise(q*3.2+uSeed+vec2(uTime*.16,-uTime*.11))*.65+noise(q*7.+uSeed-uTime*.13)*.35;
    float reach=.035+.115*smoothstep(.2,.75,n);
    reach=min(.15,reach+.06*exp(-dot(near,near)/.05)*uPointer.z);
    u=.72*(1.-length(outside)/reach);
  }else if(uShape>.5&&uShape<1.5){
    vec2 q=p*vec2(1.,ratio);
    vec2 pull=(q-uPointer.xy*vec2(1.,ratio));
    q-=pull*.35*exp(-dot(pull,pull)/.05)*uPointer.z;
    // El calor siempre cruza el centro; el contorno y el grosor salen del ruido.
    float side=uSeed*2.4;
    vec2 across=vec2(cos(side),sin(side));
    vec2 r=mat2(.8,.6,-.6,.8)*q*2.1+uSeed;
    vec2 warp=vec2(noise(r+vec2(uTime*.09,1.7)),noise(r+vec2(8.3,-uTime*.08)))-.5;
    float drift=(noise(r+warp*1.5+uTime*.05)+noise(mat2(.5,.87,-.87,.5)*r*1.3-warp*1.2+4.7))*.5-.5;
    float swell=noise(q*1.6+uSeed+vec2(3.1,uTime*.06));
    float field=dot(q-vec2(.5,.5*ratio),across)+drift*.92;
    u=.5+field/mix(.5,1.05,swell);
  }else{
    float c=curve(p.x,ratio),slope=(curve(p.x+.004,ratio)-curve(p.x-.004,ratio))/.008;
    float width=uShape<.5?mix(.37,.30,smoothstep(.85,1.25,ratio)):.50;
    width*=.86+.34*noise(vec2(p.x*2.6-uTime*.1,uSeed+4.));
    across=p.y-c;
    u=across/sqrt(1.+slope*slope*ratio*ratio)/width+.5;
  }

  vec3 color=u>0.&&u<1.?heat(u):${BACKGROUND};
  if(uShape<.5&&u>0.&&u<1.){
    float woven=wovenAt(p,ratio)*(1.-uCool);
    if(woven>.08){
      // Inclinación promedio y, en vertical, más suave: si no, los motivos se abren en abanico en las curvas.
      float tilt=(curve(p.x+.07,ratio)-curve(p.x-.07,ratio))/.14*mix(1.,.45,smoothstep(.85,1.25,ratio));
      color=aguayo(color,p,u,across,tilt,ratio,woven);
    }
  }
  if(uCool>0.&&u>0.&&u<1.){
    vec3 cold=heat((u<.8?u:(1.-u)*4.)*(1.-uCool));
    color=mix(color,cold,smoothstep(0.,.25,uCool));
  }

  float alpha=uShape>2.5?smoothstep(0.,.16,u):1.; // el halo y el recorrido dejan ver el fondo
  if(uReveal>0.){
    vec2 d=(p-uPointer.xy)*vec2(1.,ratio);
    float edge=length(d)+.22*(noise(p*vec2(4.,4.*ratio)+uSeed+uTime*.2)-.5);
    float burn=(uReveal*1.75-.12-edge)/.30;
    if(burn>0.){color=max(color*(1.-smoothstep(0.,.4,burn)),heat(min(burn,.78)));alpha=1.-smoothstep(.66,1.,burn);}
  }

  float grain=hash(floor(gl_FragCoord.xy/uGrain)+floor(uTime*10.)*.37)-.5;
  color+=grain*(.05+.13*dot(color,vec3(.33)));
  gl_FragColor=vec4(clamp(color,0.,1.)*alpha,alpha);
}`;

const UNIFORMS = [
  "uSize", "uTime", "uShape", "uSeed", "uGrain", "uCool", "uReveal", "uPointer", "uPulse",
] as const;

// Copia en JavaScript del ruido del shader, para saber por dónde pasa la onda.
const wrap = (n: number) => n - 169 * Math.floor(n / 169);
const scramble = (n: number) => wrap((26 * n + 1) * n);
const cell = (x: number, y: number) => scramble(wrap(scramble(wrap(x)) + wrap(y))) / 168;
function noise(x: number, y: number) {
  const ease = (f: number) => f * f * f * (f * (f * 6 - 15) + 10);
  const i = Math.floor(x);
  const j = Math.floor(y);
  const u = ease(x - i);
  const v = ease(y - j);
  const top = cell(i, j) * (1 - u) + cell(i + 1, j) * u;
  const bottom = cell(i, j + 1) * (1 - u) + cell(i + 1, j + 1) * u;
  return top * (1 - v) + bottom * v;
}
function smoothstep(a: number, b: number, n: number) {
  const t = Math.min(1, Math.max(0, (n - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

export interface Thermal {
  /** Posición del cursor dentro del lienzo, de 0 a 1. */
  point(x: number, y: number): void;
  release(): void;
  pulse(x?: number): void;
  cool(amount: number): void;
  reveal(open: boolean): void;
  /** Altura del borde superior de la onda en `x`, de 0 a 1. Solo para `wave`. */
  crest(x: number): number;
  setPaused(paused: boolean): void;
  setVisible(visible: boolean): void;
  destroy(): void;
}

/** Devuelve `null` si el navegador no puede dibujar la figura. */
export function createThermal(
  canvas: HTMLCanvasElement,
  shape: ThermalShape,
  onLost: () => void,
): Thermal | null {
  const gl = canvas.getContext("webgl", { antialias: false, premultipliedAlpha: true });
  if (!gl) return null;

  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.bindAttribLocation(program, 0, "a");
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error("Figura térmica:", gl.getProgramInfoLog(program));
    return null;
  }

  gl.useProgram(program);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  const at = Object.fromEntries(
    UNIFORMS.map((name) => [name, gl.getUniformLocation(program, name)]),
  ) as Record<(typeof UNIFORMS)[number], WebGLUniformLocation | null>;

  const seed = Math.random() * 20;
  const pointer = [0.5, 0.5, 0];
  const target = [0.5, 0.5, 0];
  let pulse = [0.5, -100];
  let time = 2;
  let cool = 0;
  let open = 0;
  let openTarget = 0;
  let paused = false;
  let visible = false;
  let last = 0;
  let frame = 0;

  function draw(dt: number) {
    if (!gl || !canvas.clientWidth) return;
    let scale = Math.min(window.devicePixelRatio || 1, 1.5);
    scale = Math.min(scale, Math.sqrt(MAX_PIXELS / (canvas.clientWidth * canvas.clientHeight)));
    const width = Math.round(canvas.clientWidth * scale);
    const height = Math.round(canvas.clientHeight * scale);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    }

    const follow = Math.min(1, dt * 5);
    for (let i = 0; i < 3; i++) pointer[i] += (target[i] - pointer[i]) * follow;
    open += (openTarget - open) * Math.min(1, dt * 3.2);
    if (Math.abs(openTarget - open) < 0.004) open = openTarget;

    gl.uniform2f(at.uSize, width, height);
    gl.uniform1f(at.uTime, time);
    gl.uniform1f(at.uShape, SHAPE_ID[shape]);
    gl.uniform1f(at.uSeed, seed);
    gl.uniform1f(at.uGrain, Math.max(1, scale));
    gl.uniform1f(at.uCool, cool);
    gl.uniform1f(at.uReveal, open);
    gl.uniform3f(at.uPointer, pointer[0], pointer[1], pointer[2]);
    gl.uniform2f(at.uPulse, pulse[0], pulse[1]);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  /** Equivale a `curve` del shader para la forma `wave`. */
  function waveAt(x: number) {
    const base = (n: number) =>
      0.53 + 0.11 * Math.sin(n * 6.3 + seed + time * 0.4) + 0.04 * Math.sin(n * 14 - time * 0.55) +
      0.2 * (noise(n * 3 + seed, time * 0.12) - 0.5);
    const delta = pointer[1] - base(pointer[0]);
    const near = Math.exp(-((x - pointer[0]) ** 2) / 0.02) * pointer[2];
    const age = time - pulse[1];
    const d = Math.sqrt((x - pulse[0]) ** 2 + 0.004) - 0.063;
    const ripple =
      age < 0 || age > 4
        ? 0
        : 0.07 * Math.sin(d * 20 - age * 6) * Math.exp(-age * 1.1) * smoothstep(0, 0.25, age) *
          (1 - smoothstep(age * 0.6, age * 0.6 + 0.2, d));
    return base(x) + ((0.26 * delta) / (0.26 + Math.abs(delta))) * near + ripple * 1.3;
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
    if (paused) return draw(1);
    last = performance.now();
    frame = requestAnimationFrame(loop);
  }

  /** Con el movimiento en pausa se dibuja un solo cuadro, ya en su estado final. */
  const still = () => {
    if (paused && visible) draw(1);
  };

  const resize = new ResizeObserver(still);
  resize.observe(canvas);
  const lost = () => {
    cancelAnimationFrame(frame);
    onLost();
  };
  canvas.addEventListener("webglcontextlost", lost);

  return {
    point(x, y) {
      if (target[2] === 0 && pointer[2] < 0.05 && open < 0.05) {
        pointer[0] = x;
        pointer[1] = y;
      }
      target[0] = x;
      target[1] = y;
      target[2] = paused ? 0 : 1;
    },
    release() {
      target[2] = 0;
    },
    pulse(x = 0.5) {
      if (!paused) pulse = [x, time];
    },
    cool(amount) {
      cool = Math.min(1, Math.max(0, amount));
      still();
    },
    reveal(value) {
      openTarget = value ? 1 : 0;
      still();
    },
    crest(x) {
      const ratio = canvas.clientHeight / (canvas.clientWidth || 1);
      const slope = ((waveAt(x + 0.004) - waveAt(x - 0.004)) / 0.008) * ratio;
      const width = 0.5 * (0.86 + 0.34 * noise(x * 2.6 - time * 0.1, seed + 4));
      return waveAt(x) - 0.38 * width * Math.sqrt(1 + slope * slope);
    },
    setPaused(value) {
      paused = value;
      if (paused) target[2] = 0;
      update();
    },
    setVisible(value) {
      visible = value;
      update();
    },
    destroy() {
      cancelAnimationFrame(frame);
      resize.disconnect();
      canvas.removeEventListener("webglcontextlost", lost);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.getExtension("WEBGL_lose_context")?.loseContext(); // libera el lugar sin esperar al navegador
    },
  };
}
