// Hero scene: five iPhones holding Gori's real screens, fanned over an aurora ground.
// One WebGL context. Poster first (the flat still in the markup); the canvas fades in once it has drawn.
// Rests on a phone, under reduced motion and when WebGL fails. Moves only on the entrance (1.4 s)
// and while the pointer is over the stage, so nothing loops on its own.
import * as THREE from 'three';

const stage = document.querySelector('[data-phones]');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const small = matchMedia('(max-width: 700px)').matches;

if (stage && !reduced && !small) start().catch(() => {});

async function start() {
  const lang = document.documentElement.lang.toLowerCase().startsWith('pt') ? 'pt-br' : document.documentElement.lang.slice(0, 2);
  const base = new URL('./', import.meta.url);
  const shot = (name) => new URL(`${name}-${lang}.jpg`, base).href;
  const order = ['body', 'workout', 'home', 'coach', 'review'];

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  window.__tpGl = (window.__tpGl || 0) + 1;
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.domElement.setAttribute('aria-hidden', 'true');
  let failed = false;
  renderer.debug.onShaderError = () => { failed = true; };
  stage.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(28, 2, 0.1, 50);

  // aurora ground: a plane far behind, soft moving light in the app's blue, teal and brand purple
  const aurora = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1),
    new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 }, uPointer: { value: new THREE.Vector2() } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
      fragmentShader: `
        varying vec2 vUv; uniform float uTime; uniform vec2 uPointer;
        float blob(vec2 p, vec2 c, float r){ return exp(-dot(p-c,p-c)/(r*r)); }
        void main(){
          vec2 p = vUv; float t = uTime * .12;
          vec3 base = vec3(.051,.075,.133);
          vec3 blue = vec3(.30,.61,1.), teal = vec3(.18,.83,.75), purple = vec3(.42,.27,.78);
          float b1 = blob(p, vec2(.28 + .05*sin(t*1.3) + uPointer.x*.03, .32 + .04*cos(t)), .30);
          float b2 = blob(p, vec2(.74 + .05*cos(t*1.1) + uPointer.x*.03, .40 + .05*sin(t*.9)), .26);
          float b3 = blob(p, vec2(.52 + .06*sin(t*.7), .02), .34);
          float curtain = smoothstep(.0,.9, sin(p.x*9. + t*2. + sin(p.y*3.+t)*1.4)*.5+.5) * smoothstep(.95,.25,p.y) * .10;
          vec3 col = base + blue*b1*.42 + teal*b2*.26 + purple*b3*.40 + mix(blue,teal,p.x)*curtain;
          gl_FragColor = vec4(col, 1.);
        }`,
      depthWrite: false,
    })
  );
  aurora.position.z = -6;
  scene.add(aurora);

  scene.add(new THREE.AmbientLight(0xffffff, 0.5));
  const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(2, 3, 5); scene.add(key);
  const rimBlue = new THREE.PointLight(0x4d9bff, 30, 12); rimBlue.position.set(-4, 1, 1); scene.add(rimBlue);
  const rimPurple = new THREE.PointLight(0xa78bfa, 24, 12); rimPurple.position.set(4, -1, 1); scene.add(rimPurple);

  // iPhone 17 Pro proportions: the screen's corners about 14% of its width, a thin even black border,
  // a brushed titanium band round the edge, the buttons on both sides
  const W = 0.72, H = W * 1434 / 660, D = 0.062;
  const BEZEL = 0.016, R = W * 0.145 + BEZEL;
  const BW = W + 2 * BEZEL, BH = H + 2 * BEZEL, BEV = 0.012;
  const roundRect = (w, h, r) => {
    const sh = new THREE.Shape(), x = -w / 2, y = -h / 2;
    sh.moveTo(x + r, y); sh.lineTo(x + w - r, y); sh.quadraticCurveTo(x + w, y, x + w, y + r);
    sh.lineTo(x + w, y + h - r); sh.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    sh.lineTo(x + r, y + h); sh.quadraticCurveTo(x, y + h, x, y + h - r);
    sh.lineTo(x, y + r); sh.quadraticCurveTo(x, y, x + r, y);
    return sh;
  };
  const bodyGeo = new THREE.ExtrudeGeometry(roundRect(BW - 2 * BEV, BH - 2 * BEV, R - BEV), {
    depth: D - 2 * BEV, bevelEnabled: true, bevelThickness: BEV, bevelSize: BEV, bevelSegments: 5, curveSegments: 40,
  });
  bodyGeo.translate(0, 0, -(D - 2 * BEV) / 2);
  const glass = new THREE.MeshStandardMaterial({ color: 0x05070b, metalness: 0.2, roughness: 0.15 });
  const titanium = new THREE.MeshStandardMaterial({ color: 0x5a606c, metalness: 0.9, roughness: 0.38 });
  const bodyMats = [glass, titanium];
  const screenGeo = new THREE.ShapeGeometry(roundRect(W, H, R - BEZEL), 40);
  // ShapeGeometry has no UVs in 0..1: map them from the shape's own box
  { const uv = screenGeo.attributes.uv, pos = screenGeo.attributes.position;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, pos.getX(i) / W + 0.5, pos.getY(i) / H + 0.5); }
  const btn = (h, y, side) => {
    const g = new THREE.Mesh(new THREE.CapsuleGeometry(0.008, h, 4, 12), titanium);
    g.position.set(side * (BW / 2 + 0.002), y, 0);
    return g;
  };
  const buttons = () => [
    btn(0.07, H * 0.30, -1), btn(0.13, H * 0.17, -1), btn(0.13, H * 0.06, -1),   // action, volume up, volume down
    btn(0.20, H * 0.15, 1), btn(0.10, -H * 0.08, 1),                               // side button, camera control
  ];

  const textures = await Promise.all(order.map((n) => screenTexture(shot(n), renderer)));

  const layout = [
    { x: -2.55, z: -1.0, ry: 0.55, s: 0.92 },
    { x: -1.32, z: -0.38, ry: 0.30, s: 0.97 },
    { x: 0, z: 0.1, ry: 0, s: 1.04 },
    { x: 1.32, z: -0.38, ry: -0.30, s: 0.97 },
    { x: 2.55, z: -1.0, ry: -0.55, s: 0.92 },
  ];
  const group = new THREE.Group();
  const phones = layout.map((l, i) => {
    const phone = new THREE.Group();
    phone.add(new THREE.Mesh(bodyGeo, bodyMats));
    for (const b of buttons()) phone.add(b);
    const screen = new THREE.Mesh(screenGeo, new THREE.MeshBasicMaterial({ map: textures[i], toneMapped: false }));
    screen.position.z = D / 2 + 0.001;
    phone.add(screen);
    phone.position.set(l.x, 0, l.z);
    phone.rotation.y = l.ry;
    phone.scale.setScalar(l.s);
    phone.userData = { ...l, delay: Math.abs(i - 2) * 0.12 };
    group.add(phone);
    return phone;
  });
  scene.add(group);

  function fit() {
    const r = stage.getBoundingClientRect();
    const aspect = r.width / Math.max(r.height, 1);
    renderer.setSize(r.width, r.height, false);
    camera.aspect = aspect;
    const half = THREE.MathUtils.degToRad(camera.fov / 2);
    const dW = (6.3 / 2) / (Math.tan(half) * aspect);
    const dH = (H * 1.18 / 2) / Math.tan(half);
    camera.position.set(0, 0, Math.max(dW, dH));
    camera.updateProjectionMatrix();
    const fh = 2 * Math.tan(half) * (camera.position.z + 6);
    aurora.scale.set(fh * aspect * 1.1, fh * 1.1, 1);
  }
  fit();
  new ResizeObserver(() => { fit(); draw(performance.now()); }).observe(stage);

  const target = new THREE.Vector2(), pointer = new THREE.Vector2();
  let t0 = performance.now(), activeUntil = t0 + 1600, raf = 0, visible = true;
  stage.addEventListener('pointermove', (e) => {
    const r = stage.getBoundingClientRect();
    target.set(((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1);
    activeUntil = performance.now() + 1200; loop();
  });
  stage.addEventListener('pointerleave', () => { target.set(0, 0); activeUntil = performance.now() + 1200; loop(); });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) loop(); }).observe(stage);

  const ease = (x) => 1 - Math.pow(1 - Math.min(Math.max(x, 0), 1), 3);
  function draw(now) {
    const t = (now - t0) / 1000;
    pointer.lerp(target, 0.08);
    aurora.material.uniforms.uTime.value = t;
    aurora.material.uniforms.uPointer.value.copy(pointer);
    group.rotation.y = pointer.x * 0.14;
    group.rotation.x = pointer.y * 0.06;
    for (const p of phones) {
      const k = ease((t - p.userData.delay) / 1.2);
      p.position.y = (1 - k) * -0.6 + Math.sin(t * 0.8 + p.userData.x) * 0.015 * k;
      p.rotation.y = p.userData.ry * (0.6 + 0.4 * k);
      p.scale.setScalar(p.userData.s * (0.92 + 0.08 * k));
    }
    renderer.render(scene, camera);
  }
  function loop() {
    if (raf || !visible) return;
    const step = (now) => {
      draw(now);
      raf = (now < activeUntil && visible && !document.hidden) ? requestAnimationFrame(step) : 0;
    };
    raf = requestAnimationFrame(step);
  }
  renderer.compile(scene, camera);
  draw(performance.now());
  if (failed || renderer.getContext().isContextLost()) {
    // a shader the GPU rejected: keep the still, free the context
    renderer.dispose(); renderer.domElement.remove(); window.__tpGl -= 1;
    return;
  }
  stage.classList.add('is-live');
  loop();
}

// the screenshot drawn into a canvas with the Dynamic Island on it
function screenTexture(src, renderer) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const w = 660, h = 1434;
      const c = document.createElement('canvas'); c.width = w; c.height = h;
      const g = c.getContext('2d');
      g.drawImage(img, 0, 0, w, h);
      // Dynamic Island: 126 x 37 pt on the captures' 440 pt wide screen, 11 pt from the top
      const iw = w * 126 / 440, ih = w * 37 / 440, iy = w * 11 / 440;
      g.fillStyle = '#000'; g.beginPath(); g.roundRect(w / 2 - iw / 2, iy, iw, ih, ih / 2); g.fill();
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
      resolve(tex);
    };
    img.onerror = reject;
    img.src = src;
  });
}
