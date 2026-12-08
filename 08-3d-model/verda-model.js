import * as THREE from 'three';

/**
 * VERDA P1 — Photorealistic Off-Road Autonomous Agricultural Carrier & MA-1 Modules
 * Matches SolidWorks / Fusion 360 B-Rep CAD (kaynak/model.py -> step/*.step) 1-to-1.
 * Units: meters (X = front-to-rear 0..2.60 m, Y = up, Z = right/left).
 */

export const SPECS = {
  L: 2.60,
  WB: 1.75,
  X_FA: 0.425,
  X_RA: 2.175,
  R_WHEEL: 0.33,
  W_TIRE: 0.305,
  CLEARANCE: 0.48,
  DECK_TOP: 1.05,
  MAST_TOP: 1.48,
  TRACK_MIN: 1.25,
  TRACK_MAX: 1.85,
};

// ---------------------------------------------------------------------------
// High-Craft Procedural PBR Textures (Zero external dependencies)
// ---------------------------------------------------------------------------
function makeTex(w, h, drawFn, repeat = [1, 1], isColor = true) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  drawFn(ctx, w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeat[0], repeat[1]);
  if (isColor) tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

// Deterministic value noise for organic soil / weathering
function hash2(x, y) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return s - Math.floor(s);
}
function smoothNoise(x, y) {
  const ix = Math.floor(x), iy = Math.floor(y);
  const fx = x - ix, fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
  const a = hash2(ix, iy), b = hash2(ix + 1, iy);
  const c = hash2(ix, iy + 1), d = hash2(ix + 1, iy + 1);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}
function fbm(x, y, oct = 4) {
  let v = 0, amp = 0.5, freq = 1;
  for (let i = 0; i < oct; i++) {
    v += amp * smoothNoise(x * freq, y * freq);
    freq *= 2.02;
    amp *= 0.5;
  }
  return v;
}

function createPowderCoatMaps() {
  const bump = makeTex(512, 512, (ctx, w, h) => {
    const img = ctx.createImageData(w, h);
    for (let i = 0; i < img.data.length; i += 4) {
      const n = 120 + Math.floor(Math.random() * 18);
      img.data[i] = img.data[i + 1] = img.data[i + 2] = n;
      img.data[i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    // Subtle sheet-metal panel seam & countersunk bolts
    ctx.strokeStyle = 'rgba(40,40,40,0.65)';
    ctx.lineWidth = 2;
    ctx.strokeRect(8, 8, w - 16, h - 16);
    ctx.fillStyle = 'rgba(70,70,70,0.8)';
    for (let x = 32; x < w; x += 64) {
      for (const y of [22, h - 22]) {
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }, [2, 2], false);

  const rough = makeTex(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#686868';
    ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 4) {
      for (let x = 0; x < w; x += 4) {
        const v = Math.floor(88 + fbm(x * 0.02, y * 0.02, 3) * 48);
        ctx.fillStyle = `rgb(${v},${v},${v})`;
        ctx.fillRect(x, y, 4, 4);
      }
    }
  }, [2, 2], false);

  return { bump, rough };
}

function createBrushedAluTexture() {
  return makeTex(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#c4c9cd';
    ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y++) {
      const v = 180 + Math.floor((Math.random() - 0.5) * 28);
      ctx.fillStyle = `rgb(${v},${v + 2},${v + 4})`;
      ctx.fillRect(0, y, w, 1);
    }
    // Extruded aluminum T-slot channels
    for (let i = 0; i < 8; i++) {
      const y = i * (h / 8);
      ctx.fillStyle = 'rgba(28,32,36,0.75)';
      ctx.fillRect(0, y, w, 5);
      ctx.fillStyle = 'rgba(245,250,255,0.45)';
      ctx.fillRect(0, y + 5, w, 2);
    }
  }, [1, 2], true);
}

function createCrateTexture() {
  return makeTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#18522d';
    ctx.fillRect(0, 0, w, h);
    // Molded vertical ribs
    ctx.fillStyle = '#113c20';
    for (let x = 0; x < w; x += 24) {
      ctx.fillRect(x, 0, 5, h);
    }
    // Dark ventilation slots
    ctx.fillStyle = '#091f11';
    for (let y = 34; y < h - 24; y += 30) {
      for (let x = 10; x < w - 10; x += 24) {
        ctx.fillRect(x, y, 10, 16);
      }
    }
    // Top reinforcement lip
    ctx.fillStyle = '#1f6739';
    ctx.fillRect(0, 0, w, 20);
  }, [2, 1], true);
}

function createSideDecalTexture() {
  return makeTex(512, 128, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(235, 240, 236, 0.85)';
    ctx.font = '700 44px "Barlow Condensed", sans-serif';
    ctx.fillText('VERDA P1', 18, 56);
    ctx.fillStyle = '#8ec922';
    ctx.fillRect(18, 68, 170, 5);
    ctx.fillStyle = 'rgba(220, 226, 222, 0.72)';
    ctx.font = '600 20px "Barlow", sans-serif';
    ctx.fillText('48V AWD · MA-1 MODULAR CARRIER', 18, 98);
  }, [1, 1], true);
}

function createLedBarTexture() {
  return makeTex(512, 128, (ctx, w, h) => {
    ctx.fillStyle = '#11161a';
    ctx.fillRect(0, 0, w, h);
    const cols = 16, rows = 3;
    const cw = w / cols, rh = h / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cx = (c + 0.5) * cw, cy = (r + 0.5) * rh;
        const g = ctx.createRadialGradient(cx, cy, 1, cx, cy, cw * 0.44);
        g.addColorStop(0, '#ffffff');
        g.addColorStop(0.45, '#e8f5ff');
        g.addColorStop(0.85, '#3b4f5e');
        g.addColorStop(1, '#12181e');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx, cy, cw * 0.36, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }, [1, 1], true);
}

function createRealisticEarthTextures() {
  const size = 512;
  const color = makeTex(size, size, (ctx, w, h) => {
    const img = ctx.createImageData(w, h);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const n1 = fbm(x * 0.025, y * 0.025, 4);
        const n2 = fbm(x * 0.14, y * 0.14, 3);
        const grit = (hash2(x, y) - 0.5) * 16;
        // Natural dry-to-damp Anatolian earth tones (muted, realistic, not cartoon brown)
        const base = n1 * 0.65 + n2 * 0.35;
        const r = Math.min(255, Math.max(0, 56 + base * 56 + grit));
        const g = Math.min(255, Math.max(0, 48 + base * 46 + grit * 0.85));
        const b = Math.min(255, Math.max(0, 39 + base * 35 + grit * 0.7));
        const idx = (y * w + x) * 4;
        img.data[idx] = r;
        img.data[idx + 1] = g;
        img.data[idx + 2] = b;
        img.data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }, [12, 12], true);

  const bump = makeTex(size, size, (ctx, w, h) => {
    const img = ctx.createImageData(w, h);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const n = fbm(x * 0.05, y * 0.05, 4) * 0.6 + fbm(x * 0.22, y * 0.22, 2) * 0.4;
        const v = Math.floor(Math.min(255, Math.max(0, n * 255)));
        const idx = (y * w + x) * 4;
        img.data[idx] = img.data[idx + 1] = img.data[idx + 2] = v;
        img.data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }, [12, 12], false);

  return { color, bump };
}

function createContactShadowTexture() {
  return makeTex(256, 256, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    const g = ctx.createRadialGradient(w / 2, h / 2, 12, w / 2, h / 2, w / 2);
    g.addColorStop(0, 'rgba(0,0,0,0.72)');
    g.addColorStop(0.55, 'rgba(0,0,0,0.34)');
    g.addColorStop(1, 'rgba(0,0,0,0.0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }, [1, 1], false);
}

// ---------------------------------------------------------------------------
// Shared PBR Materials Library (Industrial Automotive Grade)
// ---------------------------------------------------------------------------
export function createMaterials() {
  const { bump: coatBump, rough: coatRough } = createPowderCoatMaps();
  const brushedAlu = createBrushedAluTexture();
  const ledTex = createLedBarTexture();
  const crateTex = createCrateTexture();
  const decalTex = createSideDecalTexture();

  return {
    bodyGreen: new THREE.MeshPhysicalMaterial({
      color: 0x1d3b26,
      metalness: 0.38,
      roughness: 0.42,
      roughnessMap: coatRough,
      clearcoat: 0.55,
      clearcoatRoughness: 0.26,
      bumpMap: coatBump,
      bumpScale: 0.0018,
    }),
    gunmetal: new THREE.MeshPhysicalMaterial({
      color: 0x262b30,
      metalness: 0.68,
      roughness: 0.44,
      roughnessMap: coatRough,
      clearcoat: 0.15,
      bumpMap: coatBump,
      bumpScale: 0.0022,
    }),
    chassisDark: new THREE.MeshStandardMaterial({
      color: 0x181b1f,
      metalness: 0.72,
      roughness: 0.50,
    }),
    limeAccent: new THREE.MeshPhysicalMaterial({
      color: 0x84bd1e,
      metalness: 0.22,
      roughness: 0.34,
      clearcoat: 0.45,
      clearcoatRoughness: 0.24,
    }),
    safetyOrange: new THREE.MeshPhysicalMaterial({
      color: 0xe25309,
      metalness: 0.18,
      roughness: 0.36,
      clearcoat: 0.35,
    }),
    safetyYellow: new THREE.MeshStandardMaterial({
      color: 0xeaa000,
      metalness: 0.18,
      roughness: 0.40,
    }),
    estopRed: new THREE.MeshPhysicalMaterial({
      color: 0xd41a1a,
      metalness: 0.12,
      roughness: 0.22,
      clearcoat: 0.65,
    }),
    brushedAlu: new THREE.MeshStandardMaterial({
      map: brushedAlu,
      color: 0xd2d7db,
      metalness: 0.86,
      roughness: 0.28,
    }),
    chrome: new THREE.MeshStandardMaterial({
      color: 0xe6eaee,
      metalness: 0.96,
      roughness: 0.12,
    }),
    tireRubber: new THREE.MeshStandardMaterial({
      color: 0x1a1a19,
      metalness: 0.04,
      roughness: 0.88,
      roughnessMap: coatRough,
      bumpMap: coatBump,
      bumpScale: 0.0035,
    }),
    tireDirt: new THREE.MeshStandardMaterial({
      color: 0x2a2520, // subtle dry-soil dusting in tread lugs
      metalness: 0.03,
      roughness: 0.94,
    }),
    rimBlack: new THREE.MeshStandardMaterial({
      color: 0x1c2024,
      metalness: 0.78,
      roughness: 0.32,
    }),
    opticGlass: new THREE.MeshPhysicalMaterial({
      color: 0x071018,
      metalness: 0.25,
      roughness: 0.06,
      clearcoat: 1.0,
      reflectivity: 0.98,
    }),
    whiteDome: new THREE.MeshPhysicalMaterial({
      color: 0xe5e9ec,
      metalness: 0.06,
      roughness: 0.24,
      clearcoat: 0.55,
    }),
    ledBar: new THREE.MeshStandardMaterial({
      map: ledTex,
      emissiveMap: ledTex,
      emissive: new THREE.Color(0xdcf0ff),
      emissiveIntensity: 1.4,
      roughness: 0.15,
      metalness: 0.1,
    }),
    drlLight: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: new THREE.Color(0xe6f6ff),
      emissiveIntensity: 2.0,
      roughness: 0.1,
    }),
    tailLight: new THREE.MeshStandardMaterial({
      color: 0x991111,
      emissive: new THREE.Color(0xff2211),
      emissiveIntensity: 1.6,
      roughness: 0.18,
    }),
    beaconAmber: new THREE.MeshPhysicalMaterial({
      color: 0xff8c00,
      emissive: new THREE.Color(0xff7700),
      emissiveIntensity: 1.2,
      roughness: 0.16,
      transmission: 0.35,
      transparent: true,
      opacity: 0.92,
    }),
    crateGreen: new THREE.MeshStandardMaterial({
      map: crateTex,
      roughness: 0.54,
      metalness: 0.05,
    }),
    strawberryRed: new THREE.MeshStandardMaterial({
      color: 0xb61b24,
      metalness: 0.02,
      roughness: 0.42,
    }),
    copperCable: new THREE.MeshStandardMaterial({
      color: 0xe66614,
      metalness: 0.18,
      roughness: 0.46,
    }),
    sideDecal: new THREE.MeshStandardMaterial({
      map: decalTex,
      transparent: true,
      roughness: 0.45,
      metalness: 0.15,
      depthWrite: false,
    }),
  };
}

function tag(obj, name) {
  obj.name = name;
  obj.traverse((c) => {
    if (c.isMesh) {
      c.castShadow = true;
      c.receiveShadow = true;
      if (!c.name) c.name = name;
    }
  });
  return obj;
}

function extrudeCentered(shape, depth, bevel = 0.012, segs = 2) {
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: segs,
    curveSegments: 16,
  });
  geo.translate(0, 0, -depth / 2);
  geo.computeVertexNormals();
  return geo;
}

function makeRod(p1, p2, r1, r2, mat, segs = 12) {
  const v1 = new THREE.Vector3(...p1);
  const v2 = new THREE.Vector3(...p2);
  const dir = new THREE.Vector3().subVectors(v2, v1);
  const len = dir.length();
  const geo = new THREE.CylinderGeometry(r2 ?? r1, r1, len, segs);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.copy(v1).add(v2).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  return mesh;
}

// ---------------------------------------------------------------------------
// 1. Sculpted Off-Road Agricultural Tire + Deep-Dish Rim + Drilled Rotor + Hub
// ---------------------------------------------------------------------------
function buildOffroadWheel(side, mats) {
  const wheelGroup = new THREE.Group();
  const spinGroup = new THREE.Group();
  wheelGroup.add(spinGroup);

  const R = SPECS.R_WHEEL;
  const W = SPECS.W_TIRE;
  const rRim = 0.165;
  const rCarcass = R - 0.030;

  const profile = [
    new THREE.Vector2(rRim, -W * 0.44),
    new THREE.Vector2(rRim + 0.03, -W * 0.48),
    new THREE.Vector2(rCarcass - 0.04, -W * 0.50),
    new THREE.Vector2(rCarcass - 0.01, -W * 0.45),
    new THREE.Vector2(rCarcass, -W * 0.34),
    new THREE.Vector2(rCarcass + 0.004, 0),
    new THREE.Vector2(rCarcass, W * 0.34),
    new THREE.Vector2(rCarcass - 0.01, W * 0.45),
    new THREE.Vector2(rCarcass - 0.04, W * 0.50),
    new THREE.Vector2(rRim + 0.03, W * 0.48),
    new THREE.Vector2(rRim, W * 0.44),
  ];
  const carcassGeo = new THREE.LatheGeometry(profile, 40);
  carcassGeo.rotateX(Math.PI / 2);
  spinGroup.add(new THREE.Mesh(carcassGeo, mats.tireRubber));

  // Sidewall reinforcement ribs
  for (const s of [-1, 1]) {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(rRim + 0.048, 0.007, 8, 36),
      mats.tireRubber
    );
    ring.position.z = s * (W * 0.468);
    spinGroup.add(ring);
  }

  // 16 pairs of staggered R-1 Chevron Lugs
  const lugPairs = 16;
  const lugShape = new THREE.Shape();
  lugShape.moveTo(-0.022, 0);
  lugShape.lineTo(0.024, 0);
  lugShape.lineTo(0.014, 0.034);
  lugShape.lineTo(-0.014, 0.034);
  lugShape.closePath();
  const lugGeo = extrudeCentered(lugShape, W * 0.46, 0.004, 1);

  for (let i = 0; i < lugPairs; i++) {
    const baseAngle = (i / lugPairs) * Math.PI * 2;
    for (let half = 0; half < 2; half++) {
      const a = baseAngle + (half === 1 ? Math.PI / lugPairs : 0);
      const lug = new THREE.Mesh(lugGeo, mats.tireDirt);
      const zOff = (half === 0 ? -1 : 1) * (W * 0.235);
      const rPos = rCarcass - 0.004;
      lug.position.set(Math.cos(a) * rPos, Math.sin(a) * rPos, zOff);
      lug.rotation.z = a - Math.PI / 2;
      lug.rotateY(half === 0 ? 0.42 : -0.42);
      spinGroup.add(lug);
    }
  }

  // Deep-dish steel rim + beadlock ring + brake rotor
  const rimBarrel = new THREE.Mesh(
    new THREE.CylinderGeometry(rRim, rRim, W * 0.78, 32, 1, true),
    mats.rimBlack
  );
  rimBarrel.rotation.x = Math.PI / 2;
  spinGroup.add(rimBarrel);

  const lipRing = new THREE.Mesh(
    new THREE.TorusGeometry(rRim, 0.013, 10, 36),
    mats.rimBlack
  );
  lipRing.position.z = side * (W * 0.39);
  spinGroup.add(lipRing);

  const dishPlate = new THREE.Mesh(
    new THREE.CylinderGeometry(rRim * 0.92, rRim * 0.92, 0.024, 28),
    mats.rimBlack
  );
  dishPlate.rotation.x = Math.PI / 2;
  dishPlate.position.z = side * (W * 0.16);
  spinGroup.add(dishPlate);

  // Inner steel brake rotor
  const rotor = new THREE.Mesh(
    new THREE.CylinderGeometry(0.138, 0.138, 0.014, 28),
    mats.brushedAlu
  );
  rotor.rotation.x = Math.PI / 2;
  rotor.position.z = -side * (W * 0.08);
  spinGroup.add(rotor);

  // Center planetary hub cap
  const hubCap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.068, 0.076, 0.065, 24),
    mats.gunmetal
  );
  hubCap.rotation.x = Math.PI / 2;
  hubCap.position.z = side * (W * 0.20);
  spinGroup.add(hubCap);

  // 6 chrome wheel lug nuts + 16 beadlock bolts
  const boltGeo = new THREE.CylinderGeometry(0.010, 0.010, 0.026, 6);
  boltGeo.rotateX(Math.PI / 2);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const lugNut = new THREE.Mesh(boltGeo, mats.chrome);
    lugNut.position.set(Math.cos(a) * 0.102, Math.sin(a) * 0.102, side * (W * 0.21));
    spinGroup.add(lugNut);
  }
  const beadGeo = new THREE.CylinderGeometry(0.005, 0.005, 0.012, 6);
  beadGeo.rotateX(Math.PI / 2);
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const bb = new THREE.Mesh(beadGeo, mats.chrome);
    bb.position.set(Math.cos(a) * (rRim - 0.008), Math.sin(a) * (rRim - 0.008), side * (W * 0.40));
    spinGroup.add(bb);
  }

  // Stationary inner drivetrain: 48V 5kW PMSM Hub Motor + Cooling Fins + Caliper
  const motorZ = -side * (W * 0.24);
  const motorBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.112, 0.112, 0.17, 24),
    mats.gunmetal
  );
  motorBody.rotation.x = Math.PI / 2;
  motorBody.position.z = motorZ;
  wheelGroup.add(motorBody);

  for (let i = 0; i < 6; i++) {
    const fin = new THREE.Mesh(
      new THREE.CylinderGeometry(0.124, 0.124, 0.008, 24),
      mats.chassisDark
    );
    fin.rotation.x = Math.PI / 2;
    fin.position.z = motorZ - 0.05 + i * 0.02;
    wheelGroup.add(fin);
  }

  const upright = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.24, 0.07), mats.chassisDark);
  upright.position.set(0, 0.07, -side * (W * 0.44));
  wheelGroup.add(upright);

  const caliper = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.11, 0.05), mats.safetyOrange);
  caliper.position.set(0.07, 0.05, -side * (W * 0.10));
  wheelGroup.add(caliper);

  // Armored high-voltage orange cable loop
  const cableCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.06, -side * (W * 0.34)),
    new THREE.Vector3(0.03, 0.18, -side * (W * 0.48)),
    new THREE.Vector3(0.0, 0.26, -side * (W * 0.56)),
  ]);
  wheelGroup.add(new THREE.Mesh(new THREE.TubeGeometry(cableCurve, 12, 0.011, 8, false), mats.copperCable));

  wheelGroup.userData.spinGroup = spinGroup;
  return tag(wheelGroup, 'Tekerlek ve 48V 5kW Tahrik Köşesi');
}

// ---------------------------------------------------------------------------
// 2. Coilover Shock Absorber + Double-Wishbone Suspension
// ---------------------------------------------------------------------------
function buildCornerSuspension(xAxle, side, mats) {
  const grp = new THREE.Group();
  const zIn = side * 0.28;
  const zOut = side * 0.48;

  const arms = [
    [[xAxle - 0.14, 0.54, zIn], [xAxle, 0.46, zOut]],
    [[xAxle + 0.14, 0.54, zIn], [xAxle, 0.46, zOut]],
    [[xAxle - 0.15, 0.44, zIn], [xAxle, 0.34, zOut]],
    [[xAxle + 0.15, 0.44, zIn], [xAxle, 0.34, zOut]],
  ];
  for (const [p1, p2] of arms) {
    grp.add(makeRod(p1, p2, 0.018, 0.016, mats.chassisDark, 10));
  }

  // Coilover shock absorber + anodized reservoir canister
  const pTop = new THREE.Vector3(xAxle, 0.72, side * 0.34);
  const pBot = new THREE.Vector3(xAxle, 0.39, side * 0.46);
  grp.add(makeRod(pTop.toArray(), pBot.toArray(), 0.016, 0.016, mats.chrome, 10));
  const pMid = pTop.clone().lerp(pBot, 0.52);
  grp.add(makeRod(pTop.toArray(), pMid.toArray(), 0.026, 0.026, mats.gunmetal, 12));

  const springPts = [];
  const turns = 7, samples = 56;
  const axis = new THREE.Vector3().subVectors(pBot, pTop);
  const len = axis.length();
  const dir = axis.clone().normalize();
  const perp1 = new THREE.Vector3().crossVectors(dir, new THREE.Vector3(1, 0, 0)).normalize();
  const perp2 = new THREE.Vector3().crossVectors(dir, perp1).normalize();
  for (let i = 0; i <= samples; i++) {
    const t = 0.14 + (i / samples) * 0.72;
    const ang = (i / samples) * turns * Math.PI * 2;
    springPts.push(
      pTop.clone()
        .addScaledVector(dir, t * len)
        .addScaledVector(perp1, Math.cos(ang) * 0.036)
        .addScaledVector(perp2, Math.sin(ang) * 0.036)
    );
  }
  grp.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(springPts), 64, 0.0075, 6, false), mats.limeAccent));

  return tag(grp, 'Arazi Süspansiyonu ve Coilover');
}

// ---------------------------------------------------------------------------
// 3. Main Carrier Body (Faceted Stealth Sheet-Metal + Industrial Hardware)
// ---------------------------------------------------------------------------
export function buildCarrier(mats) {
  const root = new THREE.Group();
  root.name = 'Ana_Tasiyici_VERDA_P1';

  // Grounded Contact Ambient Occlusion Plane directly under chassis (kills floating CG feel!)
  const aoTex = createContactShadowTexture();
  const aoMat = new THREE.MeshBasicMaterial({ map: aoTex, transparent: true, opacity: 0.75, depthWrite: false });
  const aoPlane = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.2), aoMat);
  aoPlane.rotation.x = -Math.PI / 2;
  aoPlane.position.set(1.30, 0.006, 0);
  root.add(aoPlane);

  // ---- A. S355 H-Chassis Spine + Front Skid Plate ----
  const chassisGrp = new THREE.Group();
  for (const s of [-1, 1]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(2.32, 0.10, 0.10), mats.chassisDark);
    rail.position.set(1.30, 0.53, s * 0.22);
    chassisGrp.add(rail);
  }
  for (const x of [0.22, 0.425, 0.90, 1.70, 2.175, 2.42]) {
    const cross = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.095, 0.56), mats.chassisDark);
    cross.position.set(x, 0.53, 0);
    chassisGrp.add(cross);
  }
  const bellyPlate = new THREE.Mesh(new THREE.BoxGeometry(1.90, 0.016, 0.58), mats.gunmetal);
  bellyPlate.position.set(1.30, 0.48, 0);
  chassisGrp.add(bellyPlate);

  const skidGrp = new THREE.Group();
  const skidPlate = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.022, 0.62), mats.gunmetal);
  skidPlate.position.set(0.24, 0.55, 0);
  skidPlate.rotation.z = 0.52;
  skidGrp.add(skidPlate);
  for (let row = 0; row < 2; row++) {
    for (let col = -2; col <= 2; col++) {
      const slot = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.026, 0.065), mats.chassisDark);
      slot.position.set(0.18 + row * 0.09, 0.515 + row * 0.052, col * 0.105);
      slot.rotation.z = 0.52;
      skidGrp.add(slot);
    }
  }
  chassisGrp.add(skidGrp);
  root.add(tag(chassisGrp, 'S355 Ana Şasi ve Alt Koruma Plakası'));

  // ---- B. Telescopic Axles + 4 Driven Off-Road Corners ----
  const axleSleeves = new THREE.Group();
  const wheelAssemblies = [];

  for (const xAxle of [SPECS.X_FA, SPECS.X_RA]) {
    const sleeve = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.11, 0.72), mats.chassisDark);
    sleeve.position.set(xAxle, 0.53, 0);
    axleSleeves.add(sleeve);

    for (const side of [-1, 1]) {
      const slideGrp = new THREE.Group();
      const innerBeam = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.085, 0.56), mats.gunmetal);
      innerBeam.position.set(xAxle, 0.53, side * 0.22);
      slideGrp.add(innerBeam);

      const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.13, 12), mats.safetyOrange);
      pin.position.set(xAxle, 0.53, side * 0.35);
      slideGrp.add(pin);

      const wheel = buildOffroadWheel(side, mats);
      wheel.position.set(xAxle, SPECS.R_WHEEL, side * (SPECS.TRACK_MIN / 2));
      slideGrp.add(wheel);

      // Per-tire contact shadow for extra grounded realism
      const tireAO = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 0.52), aoMat);
      tireAO.rotation.x = -Math.PI / 2;
      tireAO.position.set(xAxle, 0.008, side * (SPECS.TRACK_MIN / 2));
      slideGrp.add(tireAO);

      slideGrp.add(buildCornerSuspension(xAxle, side, mats));
      root.add(slideGrp);
      wheelAssemblies.push({ slideGrp, wheel, side, xAxle });
    }
  }
  root.add(tag(axleSleeves, 'Teleskopik İz Genişliği Kızakları'));

  // ---- C. Faceted Stealth Industrial Bodywork ----
  const bodyGrp = new THREE.Group();

  const tubShape = new THREE.Shape();
  tubShape.moveTo(0.10, 0.70);
  tubShape.lineTo(0.24, 0.62);
  tubShape.lineTo(0.26, 0.72);
  tubShape.lineTo(0.62, 0.72);
  tubShape.lineTo(0.76, 0.52);
  tubShape.lineTo(1.78, 0.52);
  tubShape.lineTo(1.92, 0.72);
  tubShape.lineTo(2.42, 0.72);
  tubShape.lineTo(2.54, 0.80);
  tubShape.lineTo(2.56, 0.88);
  tubShape.lineTo(0.08, 0.88);
  tubShape.closePath();
  bodyGrp.add(tag(new THREE.Mesh(extrudeCentered(tubShape, 0.96, 0.016, 2), mats.gunmetal), 'Alt Zırhlı Gövde (RAL 7016)'));

  const hoodShape = new THREE.Shape();
  hoodShape.moveTo(0.05, 0.86);
  hoodShape.lineTo(0.26, 0.98);
  hoodShape.lineTo(0.58, 1.015);
  hoodShape.lineTo(2.50, 1.015);
  hoodShape.lineTo(2.58, 0.94);
  hoodShape.lineTo(2.56, 0.85);
  hoodShape.lineTo(2.40, 0.80);
  hoodShape.lineTo(1.90, 0.80);
  hoodShape.lineTo(1.76, 0.84);
  hoodShape.lineTo(0.78, 0.84);
  hoodShape.lineTo(0.64, 0.80);
  hoodShape.lineTo(0.10, 0.80);
  hoodShape.closePath();
  bodyGrp.add(tag(new THREE.Mesh(extrudeCentered(hoodShape, 1.12, 0.022, 2), mats.bodyGreen), 'Üst Kompozit ve Sac Kaporta'));

  // Subtle industrial VERDA P1 side decals on upper green shoulder
  for (const s of [-1, 1]) {
    const decal = new THREE.Mesh(new THREE.PlaneGeometry(0.58, 0.145), mats.sideDecal);
    decal.position.set(1.28, 0.935, s * 0.585);
    decal.rotation.y = s > 0 ? 0 : Math.PI;
    bodyGrp.add(decal);
  }

  // Flared angular wheel arch fenders + perimeter hex rivets
  const rivetGeo = new THREE.CylinderGeometry(0.006, 0.006, 0.01, 6);
  rivetGeo.rotateX(Math.PI / 2);
  for (const s of [-1, 1]) {
    const fFlare = new THREE.Shape();
    fFlare.moveTo(0.14, 0.74);
    fFlare.lineTo(0.26, 0.84);
    fFlare.lineTo(0.66, 0.84);
    fFlare.lineTo(0.78, 0.74);
    fFlare.lineTo(0.72, 0.71);
    fFlare.lineTo(0.63, 0.79);
    fFlare.lineTo(0.29, 0.79);
    fFlare.lineTo(0.20, 0.71);
    fFlare.closePath();
    const ffMesh = new THREE.Mesh(extrudeCentered(fFlare, 0.14, 0.008, 1), mats.gunmetal);
    ffMesh.position.z = s * 0.57;
    bodyGrp.add(tag(ffMesh, 'Ön Çamurluk Dodiği'));

    const rFlare = new THREE.Shape();
    rFlare.moveTo(1.86, 0.74);
    rFlare.lineTo(1.98, 0.84);
    rFlare.lineTo(2.40, 0.84);
    rFlare.lineTo(2.52, 0.75);
    rFlare.lineTo(2.46, 0.72);
    rFlare.lineTo(2.37, 0.79);
    rFlare.lineTo(2.01, 0.79);
    rFlare.lineTo(1.92, 0.71);
    rFlare.closePath();
    const rfMesh = new THREE.Mesh(extrudeCentered(rFlare, 0.14, 0.008, 1), mats.gunmetal);
    rfMesh.position.z = s * 0.57;
    bodyGrp.add(tag(rfMesh, 'Arka Çamurluk Dodiği'));

    // Rivet accents along fenders
    for (const [rx, ry] of [[0.28, 0.815], [0.46, 0.815], [0.64, 0.815], [2.00, 0.815], [2.19, 0.815], [2.38, 0.815]]) {
      const rv = new THREE.Mesh(rivetGeo, mats.chrome);
      rv.position.set(rx, ry, s * 0.645);
      bodyGrp.add(rv);
    }
  }

  // ---- D. Recessed Side LFP Battery Drawers (3 per side) ----
  for (const s of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const xPos = 0.94 + i * 0.34;
      const drawerGrp = new THREE.Group();
      const hatch = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.24, 0.03), mats.chassisDark);
      hatch.position.set(xPos, 0.67, s * 0.495);
      drawerGrp.add(hatch);

      const latchBase = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.095, 0.025), mats.limeAccent);
      latchBase.position.set(xPos, 0.79, s * 0.52);
      drawerGrp.add(latchBase);

      const latchClasp = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.055, 0.032), mats.chassisDark);
      latchClasp.position.set(xPos, 0.79, s * 0.53);
      drawerGrp.add(latchClasp);

      const handle = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.024, 0.022), mats.safetyOrange);
      handle.position.set(xPos, 0.65, s * 0.515);
      drawerGrp.add(handle);

      bodyGrp.add(tag(drawerGrp, `LFP Batarya Çekmecesi (${s > 0 ? 'Sağ' : 'Sol'} #${i + 1})`));
    }
  }

  // ---- E. Rugged Front Steel Bumper + Recovery D-Shackles + Flush LED Headlights ----
  const bumperGrp = new THREE.Group();
  const frontBeam = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.12, 0.96), mats.bodyGreen);
  frontBeam.position.set(0.05, 0.73, 0);
  bumperGrp.add(frontBeam);

  const radarPort = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.065, 0.22), mats.opticGlass);
  radarPort.position.set(0.015, 0.73, 0);
  bumperGrp.add(radarPort);

  for (const s of [-1, 1]) {
    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.125, 0.125, 0.16), mats.limeAccent);
    cap.position.set(0.065, 0.73, s * 0.52);
    cap.rotation.y = s * 0.24;
    bumperGrp.add(cap);

    const shackleMount = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.035), mats.chassisDark);
    shackleMount.position.set(0.0, 0.73, s * 0.26);
    bumperGrp.add(shackleMount);

    const dRing = new THREE.Mesh(new THREE.TorusGeometry(0.034, 0.010, 10, 20, Math.PI * 1.4), mats.limeAccent);
    dRing.position.set(-0.025, 0.71, s * 0.26);
    dRing.rotation.y = Math.PI / 2;
    dRing.rotation.z = -0.7;
    bumperGrp.add(dRing);

    const hlBezel = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.044, 0.21), mats.chassisDark);
    hlBezel.position.set(0.068, 0.825, s * 0.37);
    hlBezel.rotation.y = s * 0.14;
    bumperGrp.add(hlBezel);

    const drl = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.018, 0.185), mats.drlLight);
    drl.position.set(0.044, 0.828, s * 0.37);
    drl.rotation.y = s * 0.14;
    bumperGrp.add(drl);
  }

  const rearBeam = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.10, 0.92), mats.chassisDark);
  rearBeam.position.set(2.56, 0.83, 0);
  bumperGrp.add(rearBeam);
  for (const s of [-1, 1]) {
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.032, 0.18), mats.tailLight);
    tail.position.set(2.59, 0.89, s * 0.38);
    bumperGrp.add(tail);
  }
  bodyGrp.add(tag(bumperGrp, 'Ön/Arka Güvenlik Tamponu ve LED Farlar'));

  // ---- F. 4 Corner E-Stop Switches & Rear Amber Beacons ----
  const safetyGrp = new THREE.Group();
  for (const [x, y, z] of [[0.24, 0.99, -0.49], [0.24, 0.99, 0.49], [2.44, 1.02, -0.48], [2.44, 1.02, 0.48]]) {
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.032, 0.06), mats.safetyYellow);
    base.position.set(x, y + 0.016, z);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.02, 12), mats.chassisDark);
    stem.position.set(x, y + 0.038, z);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.020, 0.018, 16), mats.estopRed);
    cap.position.set(x, y + 0.052, z);
    safetyGrp.add(base, stem, cap);
  }
  for (const s of [-1, 1]) {
    const bBase = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.036, 0.025, 16), mats.chassisDark);
    bBase.position.set(2.44, 1.03, s * 0.34);
    const bDome = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.030, 0.065, 16), mats.beaconAmber);
    bDome.position.set(2.44, 1.075, s * 0.34);
    safetyGrp.add(bBase, bDome);
  }
  bodyGrp.add(tag(safetyGrp, 'Acil Stop ve İkaz Flaşörleri'));

  // ---- G. Swept Trapezoidal Roll-Bar Sensor Arch ----
  const archGrp = new THREE.Group();
  for (const s of [-1, 1]) {
    archGrp.add(makeRod([0.14, 0.78, s * 0.42], [0.44, 1.32, s * 0.30], 0.026, 0.024, mats.gunmetal, 14));
    archGrp.add(makeRod([0.62, 1.01, s * 0.42], [0.46, 1.32, s * 0.30], 0.024, 0.022, mats.gunmetal, 14));
    // Bolted mounting flange plate at hood base
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.016, 0.11), mats.chassisDark);
    foot.position.set(0.62, 1.018, s * 0.42);
    archGrp.add(foot);
  }
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.068, 0.74), mats.gunmetal);
  bridge.position.set(0.45, 1.33, 0);
  archGrp.add(bridge);

  const ledHousing = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.055, 0.36), mats.chassisDark);
  ledHousing.position.set(0.39, 1.27, 0);
  archGrp.add(ledHousing);

  const ledLens = new THREE.Mesh(new THREE.PlaneGeometry(0.33, 0.042), mats.ledBar);
  ledLens.position.set(0.358, 1.27, 0);
  ledLens.rotation.y = -Math.PI / 2;
  archGrp.add(ledLens);

  for (const s of [-1, 1]) {
    const camBox = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.055, 0.11), mats.chassisDark);
    camBox.position.set(0.39, 1.27, s * 0.245);
    archGrp.add(camBox);
    for (const dz of [-0.026, 0.026]) {
      const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.016, 16), mats.opticGlass);
      lens.rotation.z = Math.PI / 2;
      lens.position.set(0.352, 1.27, s * 0.245 + dz);
      archGrp.add(lens);
    }
  }

  const lidarGroup = new THREE.Group();
  lidarGroup.position.set(0.45, 1.365, 0);
  const lidarBase = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.056, 0.024, 24), mats.gunmetal);
  lidarBase.position.y = 0.012;
  const lidarWindow = new THREE.Mesh(new THREE.CylinderGeometry(0.049, 0.049, 0.058, 24), mats.opticGlass);
  lidarWindow.position.y = 0.053;
  const lidarCap = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.022, 24), mats.bodyGreen);
  lidarCap.position.y = 0.093;
  const lidarSpinner = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.036, 0.018), mats.chrome);
  lidarSpinner.position.y = 0.053;
  lidarGroup.add(lidarBase, lidarWindow, lidarCap, lidarSpinner);
  archGrp.add(lidarGroup);

  for (const s of [-1, 1]) {
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.014, 0.045, 12), mats.chrome);
    stem.position.set(0.45, 1.385, s * 0.30);
    const dish = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.052, 0.018, 24), mats.whiteDome);
    dish.position.set(0.45, 1.412, s * 0.30);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.055, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), mats.whiteDome);
    dome.scale.y = 0.55;
    dome.position.set(0.45, 1.42, s * 0.30);
    archGrp.add(stem, dish, dome);
  }
  bodyGrp.add(tag(archGrp, 'Sensör Kemeri (360° LiDAR · Çift RTK · Kamera)'));

  // ---- H. MA-1 Top Platform (D) Brushed Aluminum T-Slot Deck ----
  const deckGrp = new THREE.Group();
  const deckPlate = new THREE.Mesh(new THREE.BoxGeometry(1.40, 0.036, 1.10), mats.brushedAlu);
  deckPlate.position.set(1.30, 1.032, 0);
  deckGrp.add(deckPlate);

  const edgeFront = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.044, 1.12), mats.gunmetal);
  edgeFront.position.set(0.60, 1.036, 0);
  const edgeRear = edgeFront.clone();
  edgeRear.position.x = 2.00;
  deckGrp.add(edgeFront, edgeRear);

  for (const dx of [0.66, 1.94]) {
    for (const dz of [-0.49, 0.49]) {
      const lock = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.028, 0.075), mats.safetyOrange);
      lock.position.set(dx, 1.054, dz);
      const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.022, 12), mats.chrome);
      pin.position.set(dx, 1.072, dz);
      deckGrp.add(lock, pin);
    }
  }
  bodyGrp.add(tag(deckGrp, 'MA-1 Üst Platform (1400×1100 mm)'));

  // ---- I. Rear MA-1 (R) ISO 730 Cat. 1 3-Point Hitch ----
  const hitchGrp = new THREE.Group();
  for (const s of [-1, 1]) {
    hitchGrp.add(makeRod([2.28, 0.56, s * 0.24], [2.62, 0.48, s * 0.34], 0.018, 0.018, mats.chassisDark, 10));
    hitchGrp.add(makeRod([2.36, 0.88, s * 0.28], [2.52, 0.50, s * 0.31], 0.022, 0.015, mats.gunmetal, 10));
    const hook = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.07, 0.035), mats.safetyOrange);
    hook.position.set(2.63, 0.48, s * 0.34);
    hitchGrp.add(hook);
  }
  hitchGrp.add(makeRod([2.36, 0.90, 0], [2.62, 0.86, 0], 0.016, 0.016, mats.chrome, 10));
  bodyGrp.add(tag(hitchGrp, 'MA-1 Arka ISO 730 Üç Nokta Askı'));

  root.add(bodyGrp);

  return {
    root,
    wheelAssemblies,
    lidarSpinner,
    setTrackWidth(trackMeters) {
      const delta = (trackMeters - SPECS.TRACK_MIN) / 2;
      for (const wa of wheelAssemblies) {
        wa.slideGrp.position.z = wa.side * delta;
      }
    },
  };
}

// ---------------------------------------------------------------------------
// 4. MOD01 — Harvest Crate Carrying Platform (MA-1 D)
// ---------------------------------------------------------------------------
export function buildMod01Crates(mats) {
  const grp = new THREE.Group();
  grp.name = 'MOD01_Kasa_Tasima';

  const subFrame = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.035, 1.06), mats.brushedAlu);
  subFrame.position.set(1.30, 1.072, 0);
  grp.add(subFrame);

  const rPipe = 0.016;
  const yBot = 1.09, yTop = 1.34;
  const x0 = 0.64, x1 = 1.96, z0 = -0.51, z1 = 0.51;
  for (const x of [x0, 1.08, 1.52, x1]) {
    for (const z of [z0, z1]) {
      grp.add(makeRod([x, yBot, z], [x, yTop, z], rPipe, rPipe, mats.limeAccent, 10));
    }
  }
  grp.add(makeRod([x0, yTop, z0], [x1, yTop, z0], rPipe, rPipe, mats.limeAccent, 10));
  grp.add(makeRod([x0, yTop, z1], [x1, yTop, z1], rPipe, rPipe, mats.limeAccent, 10));
  grp.add(makeRod([x1, yTop, z0], [x1, yTop, z1], rPipe, rPipe, mats.limeAccent, 10));
  grp.add(makeRod([x0, yTop, z0], [x0, yTop, z1], rPipe, rPipe, mats.limeAccent, 10));
  grp.add(makeRod([x0, 1.21, z0], [x1, 1.21, z0], rPipe * 0.75, rPipe * 0.75, mats.limeAccent, 8));
  grp.add(makeRod([x0, 1.21, z1], [x1, 1.21, z1], rPipe * 0.75, rPipe * 0.75, mats.limeAccent, 8));

  const cratePositions = [[0.98, -0.22], [0.98, 0.22], [1.62, -0.22], [1.62, 0.22]];
  const berryGeo = new THREE.SphereGeometry(0.017, 7, 6);

  for (const [cx, cz] of cratePositions) {
    const cGrp = new THREE.Group();
    const cw = 0.58, cd = 0.39, ch = 0.24, th = 0.016;
    const bot = new THREE.Mesh(new THREE.BoxGeometry(cw, th, cd), mats.crateGreen);
    bot.position.y = th / 2;
    cGrp.add(bot);
    const wF = new THREE.Mesh(new THREE.BoxGeometry(cw, ch, th), mats.crateGreen);
    wF.position.set(0, ch / 2, cd / 2 - th / 2);
    const wB = wF.clone(); wB.position.z = -cd / 2 + th / 2;
    const wL = new THREE.Mesh(new THREE.BoxGeometry(th, ch, cd - th * 2), mats.crateGreen);
    wL.position.set(-cw / 2 + th / 2, ch / 2, 0);
    const wR = wL.clone(); wR.position.x = cw / 2 - th / 2;
    cGrp.add(wF, wB, wL, wR);

    const bed = new THREE.Mesh(new THREE.BoxGeometry(cw - 0.04, 0.16, cd - 0.04), mats.strawberryRed);
    bed.position.y = 0.12;
    cGrp.add(bed);
    for (let bx = -0.24; bx <= 0.24; bx += 0.055) {
      for (let bz = -0.15; bz <= 0.15; bz += 0.055) {
        const b = new THREE.Mesh(berryGeo, mats.strawberryRed);
        b.position.set(bx + (Math.random() - 0.5) * 0.02, 0.205 + Math.random() * 0.022, bz + (Math.random() - 0.5) * 0.02);
        cGrp.add(b);
      }
    }
    cGrp.position.set(cx, 1.09, cz);
    grp.add(cGrp);
  }

  return tag(grp, 'MOD01 Hasat Kasa Taşıma Platformu');
}

// ---------------------------------------------------------------------------
// 5. MOD02 — Underbelly 1500 mm Electric Mower Deck (MA-1 B)
// ---------------------------------------------------------------------------
export function buildMod02Mower(mats) {
  const grp = new THREE.Group();
  grp.name = 'MOD02_Bicme_1500';

  const deckShape = new THREE.Shape();
  deckShape.moveTo(-0.75, -0.34);
  deckShape.lineTo(-0.62, -0.42);
  deckShape.lineTo(0.62, -0.42);
  deckShape.lineTo(0.75, -0.34);
  deckShape.lineTo(0.75, 0.30);
  deckShape.lineTo(0.55, 0.42);
  deckShape.lineTo(-0.55, 0.42);
  deckShape.lineTo(-0.75, 0.30);
  deckShape.closePath();

  const deckGeo = extrudeCentered(deckShape, 0.12, 0.015, 2);
  deckGeo.rotateX(Math.PI / 2);
  deckGeo.rotateY(Math.PI / 2);
  const deckMesh = new THREE.Mesh(deckGeo, mats.limeAccent);
  deckMesh.position.set(1.30, 0.16, 0);
  grp.add(deckMesh);

  const skirt = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.06, 1.48), mats.chassisDark);
  skirt.position.set(1.30, 0.09, 0);
  grp.add(skirt);

  for (const [mx, mz] of [[1.24, -0.48], [1.36, 0], [1.24, 0.48]]) {
    const motor = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.074, 0.13, 20), mats.gunmetal);
    motor.position.set(mx, 0.28, mz);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.058, 0.025, 16), mats.safetyOrange);
    cap.position.set(mx, 0.355, mz);
    grp.add(motor, cap);
  }

  for (const [wx, wz] of [[0.92, -0.58], [0.92, 0.58], [1.68, -0.58], [1.68, 0.58]]) {
    const fork = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.09, 0.05), mats.chassisDark);
    fork.position.set(wx, 0.11, wz);
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.042, 16), mats.tireRubber);
    wheel.rotation.x = Math.PI / 2;
    wheel.position.set(wx, 0.065, wz);
    grp.add(fork, wheel);
  }

  for (const s of [-1, 1]) {
    grp.add(makeRod([1.05, 0.24, s * 0.22], [0.96, 0.46, s * 0.22], 0.014, 0.014, mats.chassisDark, 8));
    grp.add(makeRod([1.55, 0.24, s * 0.22], [1.64, 0.46, s * 0.22], 0.014, 0.014, mats.chassisDark, 8));
  }

  return tag(grp, 'MOD02 Göbek Altı 1500 mm Biçme Tablası');
}

// ---------------------------------------------------------------------------
// 6. MOD03 — Inter-Row Precision Cultivator (MA-1 R)
// ---------------------------------------------------------------------------
export function buildMod03Cultivator(mats) {
  const grp = new THREE.Group();
  grp.name = 'MOD03_Sira_Arasi_Capa';

  grp.add(makeRod([2.64, 0.48, -0.34], [2.64, 0.86, 0], 0.022, 0.022, mats.safetyOrange, 10));
  grp.add(makeRod([2.64, 0.48, 0.34], [2.64, 0.86, 0], 0.022, 0.022, mats.safetyOrange, 10));
  grp.add(makeRod([2.64, 0.48, -0.34], [2.64, 0.48, 0.34], 0.022, 0.022, mats.safetyOrange, 10));

  const toolbar = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.10, 1.62), mats.limeAccent);
  toolbar.position.set(2.76, 0.56, 0);
  grp.add(toolbar);

  const shiftRail = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 1.40, 12), mats.chrome);
  shiftRail.rotation.x = Math.PI / 2;
  shiftRail.position.set(2.70, 0.62, 0);
  grp.add(shiftRail);

  grp.add(makeRod([2.76, 0.60, 0], [2.76, 1.02, 0], 0.016, 0.014, mats.chassisDark, 10));
  const rowCam = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.055, 0.12), mats.gunmetal);
  rowCam.position.set(2.80, 1.02, 0);
  rowCam.rotation.z = -0.35;
  grp.add(rowCam);

  for (const uz of [-0.66, -0.22, 0.22, 0.66]) {
    const uGrp = new THREE.Group();
    uGrp.add(makeRod([2.80, 0.59, uz], [3.08, 0.44, uz], 0.012, 0.012, mats.gunmetal, 8));
    uGrp.add(makeRod([2.80, 0.51, uz], [3.08, 0.36, uz], 0.012, 0.012, mats.gunmetal, 8));
    const gw = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.055, 18), mats.tireRubber);
    gw.rotation.x = Math.PI / 2;
    gw.position.set(3.04, 0.11, uz);
    uGrp.add(gw);
    uGrp.add(makeRod([3.12, 0.42, uz], [3.16, 0.06, uz], 0.011, 0.009, mats.chrome, 8));
    const sweep = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.09, 3), mats.safetyOrange);
    sweep.rotation.z = Math.PI / 2;
    sweep.scale.set(0.35, 1, 1.3);
    sweep.position.set(3.14, 0.04, uz);
    uGrp.add(sweep);
    grp.add(uGrp);
  }

  return tag(grp, 'MOD03 Sıra Arası Hassas Çapa');
}

// ---------------------------------------------------------------------------
// 7. Photorealistic Rocky / Compacted-Earth Off-Road Proving Ground Terrain
//    (No cartoonish floating plants — pure organic multi-octave FBM earth + rocks)
// ---------------------------------------------------------------------------
export function buildOffroadTerrain() {
  const terrainGroup = new THREE.Group();
  terrainGroup.name = 'Arazi_Toprak_Zemin';

  const { color: soilColor, bump: soilBump } = createRealisticEarthTextures();
  const soilMat = new THREE.MeshStandardMaterial({
    map: soilColor,
    bumpMap: soilBump,
    bumpScale: 0.055,
    roughness: 0.92,
    metalness: 0.03,
  });

  const geo = new THREE.PlaneGeometry(56, 56, 140, 140);
  geo.rotateX(-Math.PI / 2);

  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    // Natural tilled agricultural furrows with compacted wheel ruts at Z = ±0.625 m
    const bedWave = Math.cos((z / 1.25) * Math.PI * 2);
    let h = (bedWave * 0.5 + 0.5) * 0.09 - 0.01;
    const dist = Math.hypot(x - 1.3, z);
    const hills = (fbm(x * 0.07 + 4, z * 0.07 + 4, 3) - 0.5) * 1.45 * Math.min(1, Math.max(0, (dist - 4.0) / 9.0));
    const micro = (fbm(x * 0.9, z * 0.9, 2) - 0.5) * 0.035;
    if (Math.abs(z) < 0.9 && Math.abs(x - 1.3) < 2.2) {
      h *= 0.35;
    }
    pos.setY(i, h + hills + micro);
  }
  geo.computeVertexNormals();

  const ground = new THREE.Mesh(geo, soilMat);
  ground.position.x = 1.3;
  ground.receiveShadow = true;
  terrainGroup.add(ground);

  // Realistic angular field stones & dry clods scattered naturally
  const rockGeo = new THREE.DodecahedronGeometry(0.05, 1);
  const rockMat = new THREE.MeshStandardMaterial({ color: 0x6f685e, roughness: 0.92, metalness: 0.04 });
  const rockCount = 120;
  const rockInst = new THREE.InstancedMesh(rockGeo, rockMat, rockCount);
  const dummy = new THREE.Object3D();
  const col = new THREE.Color();
  for (let i = 0; i < rockCount; i++) {
    const ang = Math.random() * Math.PI * 2;
    const rad = 2.0 + Math.random() * 13;
    const rx = 1.3 + Math.cos(ang) * rad;
    const rz = Math.sin(ang) * rad;
    const bedWave = Math.cos((rz / 1.25) * Math.PI * 2);
    const bedH = (bedWave * 0.5 + 0.5) * 0.09 - 0.01;
    const dist = Math.hypot(rx - 1.3, rz);
    const hillH = (fbm(rx * 0.07 + 4, rz * 0.07 + 4, 3) - 0.5) * 1.45 * Math.min(1, Math.max(0, (dist - 4.0) / 9.0));
    dummy.position.set(rx, bedH + hillH + 0.01, rz);
    dummy.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
    dummy.scale.set(0.5 + Math.random() * 1.3, 0.3 + Math.random() * 0.5, 0.5 + Math.random() * 1.2);
    dummy.updateMatrix();
    rockInst.setMatrixAt(i, dummy.matrix);
    const shade = 0.32 + Math.random() * 0.16;
    col.setRGB(shade * 1.06, shade, shade * 0.9);
    rockInst.setColorAt(i, col);
  }
  rockInst.castShadow = true;
  rockInst.receiveShadow = true;
  terrainGroup.add(rockInst);

  return terrainGroup;
}
