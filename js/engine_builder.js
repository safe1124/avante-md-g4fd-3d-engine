// ============================================================
// PHOTOREALISTIC HYUNDAI AVANTE MD 1.6L GAMMA GDI (G4FD)
// ULTRA-DETAILED 78-PART + PRECISION CAD TIMING CHAIN & SENSORS
// ============================================================
window.buildG4FDEngineScene = function (scene, PARTS) {
  const T = window.G4FDTextures;
  const P = window.G4FDPrecision;
  const castMaps = T.buildCastAluminumMaps();
  const vcLabel = T.buildValveCoverCastLabel();
  const nylonBump = T.buildNylonGrainBump();
  const radHoseMaps = T.buildRadiatorHoseMaps();
  const corrBump = T.buildCorrugatedBump();

  // ---- Calibrated Photorealistic PBR Material Library ----
  const M = {
    castAlum: new THREE.MeshStandardMaterial({
      color: 0xc2cbd6, metalness: 0.84, roughness: 0.34, envMapIntensity: 1.05,
      bumpMap: castMaps.bump, bumpScale: 0.016, roughnessMap: castMaps.rough
    }),
    darkCastAlum: new THREE.MeshStandardMaterial({
      color: 0x828c9a, metalness: 0.80, roughness: 0.44, envMapIntensity: 0.90,
      bumpMap: castMaps.bump, bumpScale: 0.020
    }),
    valveCoverLabel: new THREE.MeshStandardMaterial({
      map: vcLabel.map, bumpMap: vcLabel.bump, bumpScale: 0.018,
      metalness: 0.78, roughness: 0.34
    }),
    stainless: new THREE.MeshStandardMaterial({
      color: 0xf1f5f9, metalness: 0.94, roughness: 0.16, envMapIntensity: 1.15
    }),
    brushedSteel: new THREE.MeshStandardMaterial({
      color: 0xcbd5e1, metalness: 0.88, roughness: 0.28
    }),
    brass: new THREE.MeshStandardMaterial({
      color: 0xd9a84e, metalness: 0.88, roughness: 0.28
    }),
    zincBolt: new THREE.MeshStandardMaterial({
      color: 0xdbe3ec, metalness: 0.90, roughness: 0.24
    }),
    intakeNylon: new THREE.MeshStandardMaterial({
      color: 0x0b0e13, metalness: 0.08, roughness: 0.38, envMapIntensity: 0.55,
      bumpMap: nylonBump, bumpScale: 0.010
    }),
    satinBlack: new THREE.MeshStandardMaterial({
      color: 0x0a0d12, metalness: 0.08, roughness: 0.36, envMapIntensity: 0.50,
      bumpMap: nylonBump, bumpScale: 0.007
    }),
    matteRubber: new THREE.MeshStandardMaterial({
      color: 0x0c0f14, metalness: 0.02, roughness: 0.78, envMapIntensity: 0.35,
      bumpMap: radHoseMaps.bump, bumpScale: 0.012
    }),
    radHosePrint: new THREE.MeshStandardMaterial({
      map: radHoseMaps.map, bumpMap: radHoseMaps.bump, bumpScale: 0.010,
      metalness: 0.04, roughness: 0.74, envMapIntensity: 0.35
    }),
    corrugatedLoom: new THREE.MeshStandardMaterial({
      color: 0x0a0c10, metalness: 0.12, roughness: 0.46, envMapIntensity: 0.45,
      bumpMap: corrBump, bumpScale: 0.035
    }),
    foamSleeve: new THREE.MeshStandardMaterial({
      color: 0x111419, metalness: 0.0, roughness: 0.95, envMapIntensity: 0.22,
      bumpMap: nylonBump, bumpScale: 0.022
    }),
    copper: new THREE.MeshStandardMaterial({
      color: 0xb45309, metalness: 0.88, roughness: 0.26
    }),
    yellowTab: new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.06, roughness: 0.34 }),
    airbagYellow: new THREE.MeshStandardMaterial({
      color: 0xf59e0b, metalness: 0.08, roughness: 0.32, emissive: 0x78350f, emissiveIntensity: 0.2
    }),
    dipstickCap: new THREE.MeshStandardMaterial({
      map: T.buildEmbossedCap('#facc15', '#854d0e', 'ENG OIL', '', false), metalness: 0.06, roughness: 0.34
    }),
    blueWasherCap: new THREE.MeshStandardMaterial({ map: T.buildWasherCapMap(), metalness: 0.08, roughness: 0.32 }),
    oilFilterBlue: new THREE.MeshStandardMaterial({ color: 0x1d4ed8, metalness: 0.48, roughness: 0.30 }),
    coolantCap: new THREE.MeshStandardMaterial({
      map: T.buildEmbossedCap('#1e242d', '#94a3b8', 'COOLANT', ''),
      metalness: 0.08, roughness: 0.48, bumpMap: nylonBump, bumpScale: 0.008
    }),
    oilCap: new THREE.MeshStandardMaterial({
      map: T.buildEmbossedCap('#151920', '#64748b', 'SAE 5W-20', 'OIL'), metalness: 0.08, roughness: 0.42
    }),
    mountDustCap: new THREE.MeshStandardMaterial({
      map: T.buildEmbossedCap('#1a1f28', '#64748b', 'HYUNDAI', 'KIA'), metalness: 0.08, roughness: 0.50
    }),
    radCapTop: new THREE.MeshStandardMaterial({ map: T.buildRadiatorCapMap(), metalness: 0.45, roughness: 0.30 }),
    escMotor: new THREE.MeshStandardMaterial({ map: T.buildEscStickerMap(), metalness: 0.42, roughness: 0.38 }),
    batteryPlus: new THREE.MeshStandardMaterial({ map: T.buildBatteryPlusMap(), metalness: 0.08, roughness: 0.55 }),
    cowlGrille: new THREE.MeshStandardMaterial({ map: T.buildCowlGrilleMap(), metalness: 0.05, roughness: 0.65 }),
    radFins: new THREE.MeshStandardMaterial({
      map: T.buildRadiatorFinsMap(), bumpMap: T.buildRadiatorFinsMap(), bumpScale: 0.025,
      metalness: 0.72, roughness: 0.45
    }),
    fanDecal: new THREE.MeshStandardMaterial({ map: T.buildFanWarningDecal(), metalness: 0.05, roughness: 0.35 }),
    harnessTag: new THREE.MeshStandardMaterial({ map: T.buildHarnessTagMap(), metalness: 0.02, roughness: 0.65 }),
    hdpeTank: new THREE.MeshStandardMaterial({ color: 0xe7e3cf, metalness: 0.04, roughness: 0.28, transparent: true, opacity: 0.84 }),
    brakeFluidTank: new THREE.MeshStandardMaterial({ color: 0xd6cab2, metalness: 0.05, roughness: 0.26, transparent: true, opacity: 0.85 }),
    bodySilver: new THREE.MeshStandardMaterial({ color: 0xaab3be, metalness: 0.62, roughness: 0.34 }),
    firewallMat: new THREE.MeshStandardMaterial({
      color: 0x161a21, metalness: 0.05, roughness: 0.88, bumpMap: nylonBump, bumpScale: 0.015
    }),
    acGreenCap: new THREE.MeshStandardMaterial({ color: 0x86b37d, metalness: 0.05, roughness: 0.45 }),
    acTealCap: new THREE.MeshStandardMaterial({ color: 0x4b9e8e, metalness: 0.08, roughness: 0.42 }),
    tealEcu: new THREE.MeshStandardMaterial({ color: 0x1aa69a, metalness: 0.14, roughness: 0.38 }),
    yellowSeal: new THREE.MeshStandardMaterial({ color: 0xeab308, metalness: 0.05, roughness: 0.45 }),
    whiteValve: new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.08, roughness: 0.42 }),
    exhaustCast: new THREE.MeshStandardMaterial({
      color: 0x6b625b, metalness: 0.65, roughness: 0.64, bumpMap: castMaps.bump, bumpScale: 0.025
    }),
    beltMat: new THREE.MeshStandardMaterial({ color: 0x0e1116, metalness: 0.08, roughness: 0.82 }),
    sensorTeal: new THREE.MeshStandardMaterial({
      color: 0x10b981, metalness: 0.45, roughness: 0.30, emissive: 0x065f46, emissiveIntensity: 0.38
    }),
    knockGlow: new THREE.MeshStandardMaterial({
      color: 0xec4899, metalness: 0.35, roughness: 0.30, emissive: 0x9d174d, emissiveIntensity: 0.55
    }),
    injGold: new THREE.MeshStandardMaterial({
      color: 0xf59e0b, metalness: 0.72, roughness: 0.26, emissive: 0x78350f, emissiveIntensity: 0.32
    }),
    railCyan: new THREE.MeshStandardMaterial({
      color: 0x38bdf8, metalness: 0.82, roughness: 0.22, emissive: 0x0369a1, emissiveIntensity: 0.35
    }),
  };

  const root = new THREE.Group();
  scene.add(root);
  const bayGroup = new THREE.Group();
  root.add(bayGroup);
  const chassisGroup = new THREE.Group();
  root.add(chassisGroup);

  const partGroups = {};
  const shellMeshes = [];
  const allMeshes = [];
  const rotatingPulleys = [];

  function registerPartGroup(id, parent = root) {
    const g = new THREE.Group();
    g.userData.partId = id;
    const p = PARTS.find(x => x.id === id);
    g.userData.explodeVec = p ? new THREE.Vector3(...p.explode) : new THREE.Vector3();
    parent.add(g);
    partGroups[id] = g;
    return g;
  }

  function addMesh(parent, geo, mat, pos = [0, 0, 0], rot = [0, 0, 0], opts = {}) {
    const clonedMat = Array.isArray(mat) ? mat.map(x => x.clone()) : mat.clone();
    const m = new THREE.Mesh(geo, clonedMat);
    m.position.set(...pos);
    m.rotation.set(...rot);
    m.castShadow = opts.noShadow ? false : true;
    m.receiveShadow = true;
    if (opts.partId !== undefined) m.userData.partId = opts.partId;
    else if (parent.userData && parent.userData.partId !== undefined) m.userData.partId = parent.userData.partId;

    const firstMat = Array.isArray(clonedMat) ? clonedMat[0] : clonedMat;
    m.userData.origOpacity = firstMat.opacity;
    m.userData.origTransparent = firstMat.transparent;
    m.userData.origEmissive = firstMat.emissive ? firstMat.emissive.clone() : new THREE.Color(0x000000);
    m.userData.origEmissiveInt = firstMat.emissiveIntensity || 0;
    if (opts.shell) shellMeshes.push(m);
    allMeshes.push(m);
    parent.add(m);
    return m;
  }

  const boltHeadGeo = new THREE.CylinderGeometry(0.048, 0.048, 0.042, 6);
  const boltFlangeGeo = new THREE.CylinderGeometry(0.068, 0.068, 0.016, 14);
  function addHexBolt(parent, pos, rot = [0, 0, 0], scale = 1.0) {
    const g = new THREE.Group();
    g.position.set(...pos);
    g.rotation.set(...rot);
    g.scale.setScalar(scale);
    if (parent.userData && parent.userData.partId !== undefined) g.userData.partId = parent.userData.partId;
    addMesh(g, boltFlangeGeo, M.zincBolt, [0, 0, 0], [0, 0, 0], { noShadow: true });
    addMesh(g, boltHeadGeo, M.zincBolt, [0, 0.026, 0], [0, 0, 0], { noShadow: true });
    parent.add(g);
  }

  function addSpringClamp(parent, pos, rot, radius) {
    const g = new THREE.Group();
    g.position.set(...pos);
    g.rotation.set(...rot);
    if (parent.userData && parent.userData.partId !== undefined) g.userData.partId = parent.userData.partId;
    addMesh(g, new THREE.TorusGeometry(radius, 0.018, 8, 22), M.brushedSteel, [0, 0, 0], [0, 0, 0], { noShadow: true });
    addMesh(g, new THREE.BoxGeometry(0.055, 0.075, 0.032), M.brushedSteel, [0, radius + 0.03, 0.015], [0, 0, 0], { noShadow: true });
    addMesh(g, new THREE.BoxGeometry(0.055, 0.075, 0.032), M.brushedSteel, [0, radius + 0.03, -0.015], [0, 0, 0], { noShadow: true });
    parent.add(g);
  }

  function addConnector(parent, pos, rot, opts = {}) {
    const g = new THREE.Group();
    g.position.set(...pos);
    g.rotation.set(...rot);
    if (parent.userData && parent.userData.partId !== undefined) g.userData.partId = parent.userData.partId;
    const w = opts.w || 0.16, h = opts.h || 0.12, d = opts.d || 0.22;
    addMesh(g, new THREE.BoxGeometry(w, h, d), opts.mat || M.satinBlack);
    addMesh(g, new THREE.BoxGeometry(w * 0.45, h * 0.35, d * 0.65), opts.mat || M.satinBlack, [0, h * 0.55, 0]);
    if (opts.yellowSeal) {
      addMesh(g, new THREE.BoxGeometry(w * 0.82, h * 0.78, 0.045), M.yellowSeal, [0, 0, d * 0.52]);
    }
    parent.add(g);
    return g;
  }

  function addBallStud(parent, pos) {
    addMesh(parent, new THREE.CylinderGeometry(0.038, 0.072, 0.14, 12), M.satinBlack, [pos[0], pos[1], pos[2]]);
    addMesh(parent, new THREE.SphereGeometry(0.048, 12, 12), M.zincBolt, [pos[0], pos[1] + 0.10, pos[2]]);
  }

  // ============================================================
  // A. CYLINDER BLOCK (#48), TIMING COVER (#52), OIL PAN (#47)
  //    + ULTRA-DETAILED INTERNALS (#62) & ANIMATED TIMING CHAIN (#63)
  // ============================================================
  const gBlock = registerPartGroup(48);
  addMesh(gBlock, new THREE.BoxGeometry(3.52, 1.48, 1.34), M.darkCastAlum, [0, -0.32, 0], [0, 0, 0], { shell: true });
  addMesh(gBlock, new THREE.BoxGeometry(3.64, 0.68, 1.48), M.castAlum, [0, 0.72, 0], [0, 0, 0], { shell: true });
  addMesh(gBlock, new THREE.BoxGeometry(3.45, 0.28, 0.22), M.castAlum, [0.05, 0.76, 0.76], [0, 0, 0], { shell: true });

  const gTimingCov = registerPartGroup(52);
  addMesh(gTimingCov, new THREE.BoxGeometry(0.28, 2.38, 1.46), M.castAlum, [-1.96, 0.06, 0], [0, 0, 0], { shell: true });
  for (let by = -0.8; by <= 0.9; by += 0.42) {
    addHexBolt(gTimingCov, [-2.11, by, 0.65], [0, 0, Math.PI / 2], 0.85);
    addHexBolt(gTimingCov, [-2.11, by, -0.65], [0, 0, Math.PI / 2], 0.85);
  }

  const gPan = registerPartGroup(47);
  addMesh(gPan, new THREE.BoxGeometry(3.45, 0.54, 1.28), M.darkCastAlum, [0, -1.34, 0], [0, 0, 0], { shell: true });
  addMesh(gPan, new THREE.BoxGeometry(2.15, 0.34, 1.14), M.satinBlack, [-0.45, -1.68, 0], [0, 0, 0], { shell: true });
  // Drain plug bolt on oil pan
  addHexBolt(gPan, [-0.85, -1.78, -0.58], [-Math.PI / 2, 0, 0], 1.1);

  // #62 Ultra-Detailed Reciprocating Assembly: Crankshaft + 60-2 Reluctor Wheel + 3-Ring Pistons + I-Beam Rods + Ovoid DOHC Cams + 16 Helical Valve Springs!
  const gInternals = registerPartGroup(62);
  const cylX = [-1.2, -0.4, 0.4, 1.2];
  const crankPhase = [0, Math.PI, Math.PI, 0];
  const pistons = [], conrods = [], sparkFlashes = [];
  const crankGroup = new THREE.Group();
  crankGroup.position.set(0, -0.92, 0);
  crankGroup.userData.partId = 62;
  gInternals.add(crankGroup);

  addMesh(crankGroup, new THREE.CylinderGeometry(0.14, 0.14, 3.88, 22), M.stainless, [0, 0, 0], [0, 0, Math.PI / 2]);
  // 60-2 Toothed Reluctor Trigger Wheel on Transmission End of Crankshaft (monitored by CKP #57!)
  const reluctorGeo = P.createReluctorWheelGeo(0.36, 0.31, 0.045);
  reluctorGeo.rotateY(Math.PI / 2);
  addMesh(crankGroup, reluctorGeo, M.brushedSteel, [1.68, 0, 0]);

  cylX.forEach((cx, idx) => {
    const web = new THREE.Group();
    web.position.set(cx, 0, 0);
    web.rotation.x = crankPhase[idx];
    web.userData.partId = 62;
    addMesh(web, new THREE.BoxGeometry(0.14, 0.46, 0.36), M.darkCastAlum, [-0.14, 0.12, 0]);
    addMesh(web, new THREE.BoxGeometry(0.14, 0.46, 0.36), M.darkCastAlum, [0.14, 0.12, 0]);
    addMesh(web, new THREE.CylinderGeometry(0.085, 0.085, 0.32, 14), M.stainless, [0, 0.28, 0], [0, 0, Math.PI / 2]);
    crankGroup.add(web);

    pistons.push(P.buildDetailedPiston(gInternals, addMesh, M, cx));
    conrods.push(P.buildDetailedConrod(gInternals, addMesh, M, cx));

    // Detailed Iridium Spark Plug (ceramic ribbed insulator + hex + electrode)
    addMesh(gInternals, new THREE.CylinderGeometry(0.042, 0.042, 0.28, 12), M.whiteValve, [cx, 1.02, -0.05], [0, 0, 0], { noShadow: true });
    addMesh(gInternals, new THREE.CylinderGeometry(0.055, 0.055, 0.06, 6), M.stainless, [cx, 0.88, -0.05], [0, 0, 0], { noShadow: true });
    addMesh(gInternals, new THREE.CylinderGeometry(0.036, 0.036, 0.18, 10), M.brushedSteel, [cx, 0.76, -0.05], [0, 0, 0], { noShadow: true });

    const flash = new THREE.Mesh(
      new THREE.SphereGeometry(0.16, 12, 12),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0 })
    );
    flash.position.set(cx, 0.52, 0);
    gInternals.add(flash);
    sparkFlashes.push(flash);
  });

  // 16 Helical Valve Springs & Lifter Buckets!
  P.build16ValveSprings(gInternals, addMesh, M, cylX);

  // Dual Overhead Camshafts with true Ovoid Egg-Shaped Cam Lobes + 3-Lobe HPFP Drive Cam!
  const camLobeGeo = P.createCamLobeGeo(0.092, 0.078, 0.075);
  camLobeGeo.rotateY(Math.PI / 2);
  const triLobeGeo = P.createTriLobeCamGeo(0.10, 0.042, 0.13);
  triLobeGeo.rotateY(Math.PI / 2);

  const camIntake = new THREE.Group(); camIntake.position.set(0, 1.15, 0.34); camIntake.userData.partId = 62; gInternals.add(camIntake);
  const camExhaust = new THREE.Group(); camExhaust.position.set(0, 1.15, -0.34); camExhaust.userData.partId = 62; gInternals.add(camExhaust);
  [camIntake, camExhaust].forEach((cg, sideIdx) => {
    addMesh(cg, new THREE.CylinderGeometry(0.068, 0.068, 3.68, 16), M.stainless, [0, 0, 0], [0, 0, Math.PI / 2]);
    cylX.forEach((cx, i) => {
      const lobePhase = i * (Math.PI / 2) + sideIdx * 1.1;
      addMesh(cg, camLobeGeo, M.brushedSteel, [cx - 0.12, 0, 0], [lobePhase, 0, 0], { noShadow: true });
      addMesh(cg, camLobeGeo, M.brushedSteel, [cx + 0.12, 0, 0], [lobePhase, 0, 0], { noShadow: true });
    });
  });
  // Real 3-Lobe High-Pressure Fuel Pump Drive Cam on Exhaust Camshaft right under HPFP (#11)!
  addMesh(camExhaust, triLobeGeo, M.stainless, [1.56, 0, 0]);

  // #63 ULTRA-DETAILED TIMING CHAIN & DUAL-CVVT PHASER SYSTEM (72 Moving Steel Links + Toothed Gears + Hydraulic Ratchet Tensioner!)
  const gTiming = registerPartGroup(63);
  const timingSys = P.buildTimingChainSystem(gTiming, addMesh, addHexBolt, M);

  // ============================================================
  // B. ROCKER COVER (#01), BALL STUDS (#10), TROUGH (#25), SUB-HARNESS (#26)
  // ============================================================
  const gRocker = registerPartGroup(1);
  addMesh(gRocker, new THREE.BoxGeometry(3.48, 0.34, 1.44), M.castAlum, [0.08, 1.24, 0], [0, 0, 0], { shell: true });
  addMesh(gRocker, new THREE.CylinderGeometry(0.46, 0.50, 1.44, 24, 1, false, 0, Math.PI), M.castAlum, [-1.62, 1.24, 0], [Math.PI / 2, 0, Math.PI / 2], { shell: true });
  addMesh(gRocker, new THREE.BoxGeometry(3.32, 0.22, 0.42), M.castAlum, [0.06, 1.44, 0.46], [0, 0, 0], { shell: true });
  addMesh(gRocker, new THREE.BoxGeometry(3.32, 0.22, 0.44), M.castAlum, [0.06, 1.44, -0.46], [0, 0, 0], { shell: true });
  addMesh(gRocker, new THREE.PlaneGeometry(1.48, 0.34), M.valveCoverLabel, [0.18, 1.555, 0.44], [-Math.PI / 2, 0, 0], { noShadow: true });
  [-0.58, 0.92].forEach(bx => {
    addMesh(gRocker, new THREE.BoxGeometry(0.32, 0.20, 0.26), M.castAlum, [bx, 1.56, 0.48]);
    addHexBolt(gRocker, [bx, 1.66, 0.48], [0, 0, 0], 0.95);
  });
  [-1.55, -0.95, -0.25, 0.45, 1.15, 1.68].forEach(bx => {
    addHexBolt(gRocker, [bx, 1.42, 0.68], [0, 0, 0], 0.82);
    addHexBolt(gRocker, [bx, 1.42, -0.68], [0, 0, 0], 0.82);
  });

  const gStuds = registerPartGroup(10);
  addBallStud(gStuds, [-0.88, 1.56, -0.58]);
  addBallStud(gStuds, [0.78, 1.56, -0.58]);
  addBallStud(gStuds, [-1.15, 0.98, 1.28]);
  addBallStud(gStuds, [1.22, 0.98, 1.28]);

  const gTrough = registerPartGroup(25);
  addMesh(gTrough, new THREE.BoxGeometry(3.22, 0.14, 0.20), M.satinBlack, [0.10, 1.46, 0.72]);
  for (let kx = -1.1; kx <= 1.3; kx += 0.48) {
    addMesh(gTrough, new THREE.BoxGeometry(0.10, 0.08, 0.06), M.satinBlack, [kx, 1.46, 0.83]);
  }
  addMesh(gTrough, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.42, 1.44, 0.72), new THREE.Vector3(-1.72, 1.15, 0.92),
    new THREE.Vector3(-1.58, 0.55, 1.38), new THREE.Vector3(-1.48, -0.25, 1.38)
  ]), 28, 0.052, 10, false), M.corrugatedLoom);

  const gSubHarn = registerPartGroup(26);
  addConnector(gSubHarn, [-0.42, 1.24, 0.94], [0, Math.PI / 2 - 0.12, 0], { w: 0.22, h: 0.18, d: 0.48 });
  addConnector(gSubHarn, [0.68, 1.24, 0.92], [0, Math.PI / 2, 0], { w: 0.20, h: 0.16, d: 0.42 });
  addMesh(gSubHarn, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.68, 1.24, 0.94), new THREE.Vector3(-1.35, 1.18, 1.08),
    new THREE.Vector3(-1.42, 0.75, 1.42), new THREE.Vector3(-1.05, 0.42, 1.55), new THREE.Vector3(-1.38, 0.12, 1.32)
  ]), 36, 0.072, 12, false), M.corrugatedLoom);
  addMesh(gSubHarn, new THREE.CylinderGeometry(0.082, 0.082, 0.24, 14), M.harnessTag, [-1.05, 1.22, 1.02], [0, 0.2, Math.PI / 2]);

  const gOilCap = registerPartGroup(2);
  addMesh(gOilCap, new THREE.CylinderGeometry(0.25, 0.26, 0.13, 28), [M.satinBlack, M.oilCap, M.satinBlack], [-1.18, 1.61, 0.18]);
  addMesh(gOilCap, new THREE.BoxGeometry(0.46, 0.10, 0.075), M.satinBlack, [-1.18, 1.70, 0.18], [0, 0.38, 0]);

  // #04 Exhaust OCV & #05 Intake OCV (Ultra-Detailed Spool Barrel + Oil Ports + Screens + Bolt + Solenoid!)
  const gOcvEx = registerPartGroup(4);
  P.buildDetailedOCV(gOcvEx, addMesh, addHexBolt, addConnector, M, [-1.62, 1.60, -0.46], [0, 0, 0]);
  addMesh(gOcvEx, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.62, 1.56, -0.02), new THREE.Vector3(-1.58, 1.48, 0.36), new THREE.Vector3(-1.45, 1.46, 0.70)
  ]), 16, 0.028, 8, false), M.corrugatedLoom);

  const gOcvIn = registerPartGroup(5);
  P.buildDetailedOCV(gOcvIn, addMesh, addHexBolt, addConnector, M, [-1.68, 0.86, 0.56], [0.35, 0.18, 0]);

  // #06 Exhaust CMP & #07 Intake CMP (Ultra-Detailed Hall Probe + O-Ring + Brass Bolt Ear + Yellow Seal Plug!)
  const gCmpEx = registerPartGroup(6);
  P.buildDetailedCMP(gCmpEx, addMesh, addHexBolt, addConnector, M, [1.88, 1.12, -0.48], [0, 0, 0], true);

  const gCmpIn = registerPartGroup(7);
  P.buildDetailedCMP(gCmpIn, addMesh, addHexBolt, addConnector, M, [1.86, 1.08, 0.24], [0, 0, 0], false);

  // #24 Stick Ignition Coils (x4)
  const gCoils = registerPartGroup(24);
  cylX.forEach((cx, i) => {
    addMesh(gCoils, new THREE.BoxGeometry(0.26, 0.14, 0.30), M.satinBlack, [cx, 1.54, -0.04]);
    addMesh(gCoils, new THREE.CylinderGeometry(0.075, 0.075, 0.22, 12), M.satinBlack, [cx, 1.40, -0.04]);
    addHexBolt(gCoils, [cx + 0.14, 1.56, -0.14], [0, 0, 0], 0.72);
    addConnector(gCoils, [cx - 0.02, 1.54, 0.16], [0, 0, 0], { w: 0.12, h: 0.10, d: 0.14 });
    addMesh(gCoils, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
      new THREE.Vector3(cx - 0.02, 1.54, 0.24), new THREE.Vector3(cx - 0.02, 1.60, 0.48), new THREE.Vector3(cx + (i === 0 ? 0.12 : 0), 1.50, 0.72)
    ]), 14, 0.024, 8, false), M.matteRubber);
  });

  // ============================================================
  // C. ENGINE MOUNT (#08) & LIFTING HANGER (#09)
  // ============================================================
  const gMount = registerPartGroup(8);
  addMesh(gMount, new THREE.CylinderGeometry(0.42, 0.46, 0.76, 28), M.satinBlack, [-2.92, 0.66, 0.14]);
  addMesh(gMount, new THREE.CylinderGeometry(0.445, 0.445, 0.16, 24, 1, true, -0.6, 1.4), M.harnessTag, [-2.92, 0.56, 0.14]);
  addMesh(gMount, new THREE.BoxGeometry(0.95, 0.12, 0.42), M.satinBlack, [-3.12, 0.62, 0.28], [0, 0.35, 0]);
  addHexBolt(gMount, [-3.46, 0.70, 0.38], [0, 0, 0], 1.15);
  addMesh(gMount, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
    new THREE.Vector3(-2.92, 1.06, 0.08), new THREE.Vector3(-2.45, 0.96, 0.20), new THREE.Vector3(-2.02, 0.72, 0.35)
  ]), 16, 0.13, 10, false), M.satinBlack);
  addMesh(gMount, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
    new THREE.Vector3(-2.92, 1.06, 0.18), new THREE.Vector3(-2.45, 0.92, -0.05), new THREE.Vector3(-2.02, 0.78, -0.15)
  ]), 16, 0.12, 10, false), M.satinBlack);
  addHexBolt(gMount, [-2.98, 1.12, 0.05], [0, 0, 0], 1.25);
  addMesh(gMount, new THREE.CylinderGeometry(0.20, 0.21, 0.34, 24), [M.satinBlack, M.mountDustCap, M.satinBlack], [-2.68, 1.22, 0.18]);
  addHexBolt(gMount, [-2.12, 0.84, 0.38], [0, 0, -0.5], 1.1);
  addHexBolt(gMount, [-2.12, 0.88, -0.14], [0, 0, -0.5], 1.1);

  const gHanger = registerPartGroup(9);
  addMesh(gHanger, new THREE.BoxGeometry(0.08, 0.72, 0.28), M.darkCastAlum, [-1.96, 1.06, 0.56]);
  addMesh(gHanger, new THREE.TorusGeometry(0.11, 0.036, 10, 22), M.darkCastAlum, [-1.96, 1.42, 0.56], [0, Math.PI / 2, 0]);
  addHexBolt(gHanger, [-2.02, 0.96, 0.56], [0, 0, Math.PI / 2], 0.9);
  addHexBolt(gHanger, [-2.02, 0.76, 0.56], [0, 0, Math.PI / 2], 0.9);

  // ============================================================
  // D. GDI HPFP (#11, LIVE ANIMATED SPRING PLUNGER!), SPILL (#12), LP/HP LINES (#13,#14),
  //    KNOCK (#53), INJECTORS (#54), RAIL (#55), RPS (#56)
  // ============================================================
  const gHpfp = registerPartGroup(11);
  addMesh(gHpfp, new THREE.CylinderGeometry(0.23, 0.28, 0.44, 20), M.castAlum, [1.56, 1.48, -0.56], [0, 0, 0], { shell: true });
  // 2-Bolt Mounting Flange
  addMesh(gHpfp, new THREE.BoxGeometry(0.68, 0.07, 0.36), M.castAlum, [1.56, 1.66, -0.56]);
  addHexBolt(gHpfp, [1.28, 1.72, -0.56], [0, 0, 0], 0.85);
  addHexBolt(gHpfp, [1.84, 1.72, -0.56], [0, 0, 0], 0.85);
  // Hexagonal machined stainless body + stepped dome pulsation damper
  addMesh(gHpfp, new THREE.CylinderGeometry(0.24, 0.24, 0.28, 6), M.stainless, [1.56, 1.78, -0.56]);
  addMesh(gHpfp, new THREE.CylinderGeometry(0.255, 0.255, 0.18, 28), M.stainless, [1.56, 1.98, -0.56]);
  addMesh(gHpfp, new THREE.TorusGeometry(0.19, 0.055, 12, 28), M.stainless, [1.56, 2.06, -0.56], [Math.PI / 2, 0, 0]);
  // Internal Reciprocating HPFP Plunger + Helical Return Spring riding on Exhaust 3-Lobe Cam (visible in X-Ray!)
  const hpfpPlunger = new THREE.Group();
  hpfpPlunger.position.set(1.56, 1.38, -0.34);
  hpfpPlunger.userData.partId = 11;
  addMesh(hpfpPlunger, new THREE.CylinderGeometry(0.055, 0.055, 0.32, 14), M.stainless, [0, 0, 0]);
  addMesh(hpfpPlunger, P.createHelicalSpringGeo(0.11, 0.26, 6, 0.015), M.brushedSteel, [0, 0.02, 0]);
  gHpfp.add(hpfpPlunger);

  const gSpill = registerPartGroup(12);
  addMesh(gSpill, new THREE.CylinderGeometry(0.095, 0.095, 0.24, 16), M.satinBlack, [1.26, 1.78, -0.56], [0, 0, Math.PI / 2]);
  addConnector(gSpill, [1.10, 1.78, -0.56], [0, -Math.PI / 2, 0], { w: 0.14, h: 0.12, d: 0.18, yellowSeal: true });

  const gLpFeed = registerPartGroup(13);
  addMesh(gLpFeed, new THREE.CylinderGeometry(0.082, 0.082, 0.36, 16), M.darkCastAlum, [1.92, 1.78, -0.56], [0, 0, Math.PI / 2]);
  addMesh(gLpFeed, new THREE.CylinderGeometry(0.086, 0.086, 0.045, 16), M.yellowSeal, [2.04, 1.78, -0.56], [0, 0, Math.PI / 2]);
  addMesh(gLpFeed, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
    new THREE.Vector3(2.10, 1.78, -0.56), new THREE.Vector3(2.48, 1.66, -0.52),
    new THREE.Vector3(2.75, 1.25, -0.35), new THREE.Vector3(2.85, 0.72, -0.25)
  ]), 22, 0.042, 10, false), M.matteRubber);

  const gHpPipe = registerPartGroup(14);
  addMesh(gHpPipe, new THREE.CylinderGeometry(0.075, 0.075, 0.14, 6), M.stainless, [1.56, 1.74, -0.30], [Math.PI / 2, 0, 0]);
  addMesh(gHpPipe, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
    new THREE.Vector3(1.56, 1.74, -0.22), new THREE.Vector3(1.58, 1.54, 0.18),
    new THREE.Vector3(1.44, 0.96, 0.74), new THREE.Vector3(1.24, 0.62, 0.84)
  ]), 26, 0.032, 10, false), M.stainless);

  // #53 Authentic Donut Knock Sensor + Pigtail + 2-Pin Plug!
  const gKnock = registerPartGroup(53);
  P.buildDetailedKnockSensor(gKnock, addMesh, addHexBolt, addConnector, M, [0.0, -0.22, 0.72]);

  // #54 Authentic Multi-Stepped GDI Direct Injectors (x4)
  const gInj = registerPartGroup(54);
  cylX.forEach(cx => { P.buildDetailedGDIInjector(gInj, addMesh, M, [cx, 0.44, 0.76]); });

  // #55 High-Pressure Fuel Rail with 4 Machined Injector Cups & Mounting Bosses
  const gRail = registerPartGroup(55);
  addMesh(gRail, new THREE.CylinderGeometry(0.078, 0.078, 2.76, 18), M.railCyan, [-0.02, 0.62, 0.84], [0, 0, Math.PI / 2]);
  cylX.forEach(cx => {
    addMesh(gRail, new THREE.CylinderGeometry(0.072, 0.072, 0.14, 14), M.stainless, [cx, 0.56, 0.82], [0.55, 0, 0]);
  });

  // #56 Authentic 24mm Hex Stainless Fuel Rail Pressure Sensor (RPS)
  const gRps = registerPartGroup(56);
  addMesh(gRps, new THREE.CylinderGeometry(0.072, 0.072, 0.12, 14), M.stainless, [1.38, 0.62, 0.84], [0, 0, Math.PI / 2]);
  addMesh(gRps, new THREE.CylinderGeometry(0.105, 0.105, 0.10, 6), M.stainless, [1.46, 0.62, 0.84], [0, 0, Math.PI / 2]);
  addMesh(gRps, new THREE.CylinderGeometry(0.082, 0.088, 0.14, 16), M.brushedSteel, [1.56, 0.62, 0.84], [0, 0, Math.PI / 2]);
  addConnector(gRps, [1.70, 0.62, 0.84], [0, Math.PI / 2, 0], { w: 0.13, h: 0.12, d: 0.20, mat: M.sensorTeal });

  // ============================================================
  // E. INTAKE MANIFOLD (#16), MAP (#17), LIVE BUTTERFLY ETC (#18), TPS (#78)
  // ============================================================
  const gIntake = registerPartGroup(16);
  addMesh(gIntake, new THREE.BoxGeometry(3.25, 0.26, 0.34), M.intakeNylon, [0.05, 0.86, 0.90], [0, 0, 0], { shell: true });
  cylX.forEach((cx, idx) => {
    const c = new THREE.CatmullRomCurve3([
      new THREE.Vector3(cx, 0.86, 0.82), new THREE.Vector3(cx + 0.04, 0.88, 1.38),
      new THREE.Vector3(cx + 0.16, 0.36, 1.62), new THREE.Vector3(cx + 0.22, -0.22, 1.48),
      new THREE.Vector3(cx + 0.14, -0.58, 1.34)
    ]);
    addMesh(gIntake, new THREE.TubeGeometry(c, 32, 0.25, 18, false), M.intakeNylon, [0, 0, 0], [0, 0, 0], { shell: true });
    if (idx < 3) addMesh(gIntake, new THREE.BoxGeometry(0.38, 0.85, 0.18), M.intakeNylon, [cx + 0.45, 0.15, 1.38], [0.18, 0, 0], { shell: true });
    addHexBolt(gIntake, [cx - 0.18, 0.99, 0.96], [0, 0, 0], 0.8);
  });
  addMesh(gIntake, new THREE.CylinderGeometry(0.36, 0.38, 3.35, 22), M.intakeNylon, [0.22, -0.52, 1.32], [0, 0, Math.PI / 2], { shell: true });
  addMesh(gIntake, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.24, 1.18, 0.98), new THREE.Vector3(0.26, 0.72, 1.66),
    new THREE.Vector3(0.34, 0.36, 1.84), new THREE.Vector3(1.18, 0.36, 1.84),
    new THREE.Vector3(1.68, 0.46, 1.56), new THREE.Vector3(1.74, 0.88, 1.02)
  ]), 30, 0.032, 10, false), M.satinBlack);
  addMesh(gIntake, new THREE.BoxGeometry(0.16, 0.10, 0.08), M.intakeNylon, [0.56, 0.36, 1.84]);
  addMesh(gIntake, new THREE.BoxGeometry(0.16, 0.10, 0.08), M.intakeNylon, [1.18, 0.36, 1.84]);

  const gBreather = registerPartGroup(22);
  addMesh(gBreather, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.62, 1.52, -0.22), new THREE.Vector3(1.65, 1.38, 0.22),
    new THREE.Vector3(2.58, 0.94, 0.88), new THREE.Vector3(3.15, 0.16, 1.36)
  ]), 28, 0.105, 14, false), M.foamSleeve);
  addSpringClamp(gBreather, [3.12, 0.20, 1.32], [0.6, 0, 0], 0.105);

  const gPcv = registerPartGroup(23);
  addMesh(gPcv, new THREE.CylinderGeometry(0.062, 0.062, 0.10, 6), M.brass, [0.08, 1.24, 0.92], [Math.PI / 2, 0, 0]);
  addMesh(gPcv, new THREE.CylinderGeometry(0.044, 0.038, 0.12, 12), M.satinBlack, [0.08, 1.22, 1.01], [Math.PI / 2, 0, 0]);
  addMesh(gPcv, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.08, 1.18, 0.98), new THREE.Vector3(0.06, 0.85, 1.38),
    new THREE.Vector3(0.08, 0.42, 1.72), new THREE.Vector3(0.14, 0.25, 1.54)
  ]), 22, 0.038, 10, false), M.matteRubber);

  const gPcsv = registerPartGroup(15);
  addMesh(gPcsv, new THREE.CylinderGeometry(0.14, 0.14, 0.32, 18), M.satinBlack, [1.76, 1.02, 0.92], [0.4, 0, 0.45]);
  addConnector(gPcsv, [1.96, 1.12, 0.82], [0, Math.PI / 2, 0], { w: 0.15, h: 0.13, d: 0.22, yellowSeal: true });
  addMesh(gPcsv, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
    new THREE.Vector3(1.76, 0.88, 0.94), new THREE.Vector3(1.78, 0.62, 1.12), new THREE.Vector3(1.62, 0.56, 1.32)
  ]), 16, 0.052, 10, false), M.matteRubber);
  addSpringClamp(gPcsv, [1.76, 0.86, 0.96], [Math.PI / 2, 0, 0], 0.062);

  // #17 Authentic Bosch MAP/IAT Sensor!
  const gMap = registerPartGroup(17);
  P.buildDetailedMAPSensor(gMap, addMesh, addHexBolt, addConnector, M, [1.48, -0.45, 1.62]);

  const gDip = registerPartGroup(3);
  addMesh(gDip, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.26, -1.25, 0.88), new THREE.Vector3(-1.22, -0.32, 1.32), new THREE.Vector3(-1.12, -0.06, 1.56)
  ]), 16, 0.032, 8, false), M.satinBlack);
  addMesh(gDip, new THREE.BoxGeometry(0.46, 0.10, 0.075), M.dipstickCap, [-1.02, -0.02, 1.64], [0, 0.12, 0]);
  addMesh(gDip, new THREE.CylinderGeometry(0.06, 0.05, 0.14, 12), M.yellowTab, [-1.14, -0.08, 1.58], [0.4, 0, 0]);

  // #18 Electronic Throttle Body with Live Animated Butterfly Plate + #78 TPS Servo Housing with Spring Clips!
  const gEtc = registerPartGroup(18);
  const throttleButterfly = P.buildDetailedThrottleBody(gEtc, addMesh, addHexBolt, M, [2.12, -0.18, 1.36]);

  const gTps = registerPartGroup(78);
  addMesh(gTps, new THREE.BoxGeometry(0.28, 0.42, 0.24), M.satinBlack, [2.12, 0.04, 1.02]);
  // 4 stainless spring clips holding TPS servo cover
  [[-0.14, 0.12], [0.14, 0.12], [-0.14, -0.10], [0.14, -0.10]].forEach(([dx, dy]) => {
    addMesh(gTps, new THREE.BoxGeometry(0.03, 0.08, 0.06), M.stainless, [2.12 + dx, 0.04 + dy, 1.08], [0, 0, 0], { noShadow: true });
  });
  addConnector(gTps, [2.12, 0.14, 0.84], [0, 0, 0], { w: 0.18, h: 0.12, d: 0.16, mat: M.sensorTeal });

  const gDuct = registerPartGroup(19);
  const ductCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(2.36, -0.18, 1.36), new THREE.Vector3(3.02, -0.14, 1.38),
    new THREE.Vector3(3.52, -0.06, 1.58), new THREE.Vector3(3.85, 0.02, 1.72)
  ]);
  addMesh(gDuct, new THREE.TubeGeometry(ductCurve, 28, 0.32, 20, false), M.matteRubber, [0, 0, 0], [0, 0, 0], { shell: true });
  for (let k = 0; k < 7; k++) {
    const t = 0.12 + k * 0.125;
    const pt = ductCurve.getPoint(t);
    const ring = addMesh(gDuct, new THREE.TorusGeometry(0.34, 0.032, 10, 22), M.matteRubber, [pt.x, pt.y, pt.z], [0, 0, 0], { shell: true });
    ring.lookAt(pt.clone().add(ductCurve.getTangent(t)));
  }
  addSpringClamp(gDuct, [2.42, -0.18, 1.36], [0, Math.PI / 2, 0], 0.34);

  const gAirBox = registerPartGroup(20);
  addMesh(gAirBox, new THREE.BoxGeometry(1.48, 1.18, 1.42), M.intakeNylon, [4.52, 0.05, 1.72]);
  addMesh(gAirBox, new THREE.BoxGeometry(1.56, 0.12, 1.50), M.intakeNylon, [4.52, 0.56, 1.72]);

  const gSnorkel = registerPartGroup(21);
  addMesh(gSnorkel, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
    new THREE.Vector3(4.15, 0.12, 2.38), new THREE.Vector3(3.45, 0.18, 2.92), new THREE.Vector3(2.45, 0.20, 3.05)
  ]), 20, 0.24, 14, false), M.intakeNylon);

  // ============================================================
  // F. ALTERNATOR (#27), MULTI-RIBBED PULLEYS (#50, #51, #38), 6PK BELT (#28)
  // ============================================================
  const gAlt = registerPartGroup(27);
  addMesh(gAlt, new THREE.CylinderGeometry(0.46, 0.46, 0.72, 26), M.castAlum, [-1.62, 0.08, 1.16], [0, 0, Math.PI / 2]);
  addMesh(gAlt, new THREE.CylinderGeometry(0.41, 0.41, 0.42, 22), M.copper, [-1.62, 0.08, 1.16], [0, 0, Math.PI / 2]);
  for (let a = 0; a < 12; a++) {
    const ang = (a / 12) * Math.PI * 2;
    addMesh(gAlt, new THREE.BoxGeometry(0.46, 0.06, 0.08), M.castAlum,
      [-1.62, 0.08 + Math.cos(ang) * 0.44, 1.16 + Math.sin(ang) * 0.44], [ang, 0, 0]);
  }
  addMesh(gAlt, new THREE.CylinderGeometry(0.42, 0.40, 0.18, 22), M.satinBlack, [-1.22, 0.08, 1.16], [0, 0, Math.PI / 2]);
  addConnector(gAlt, [-1.18, 0.05, 1.48], [0, 0, 0], { w: 0.15, h: 0.16, d: 0.14 });
  addMesh(gAlt, new THREE.BoxGeometry(0.18, 0.36, 0.16), M.darkCastAlum, [-1.92, 0.56, 1.18]);
  addMesh(gAlt, new THREE.CylinderGeometry(0.036, 0.036, 0.52, 10), M.zincBolt, [-1.92, 0.62, 1.18], [Math.PI / 2, 0, 0]);
  addHexBolt(gAlt, [-1.92, 0.62, 1.44], [Math.PI / 2, 0, 0], 1.1);
  // Multi-ribbed LatheGeometry Alternator Pulley!
  const altPulley = addMesh(gAlt, P.createMultiRibPulleyGeo(0.22, 0.22, 6), M.satinBlack, [-2.16, 0.08, 1.16]);
  rotatingPulleys.push({ mesh: altPulley, ratio: 2.2 });

  const gAc = registerPartGroup(38);
  addMesh(gAc, new THREE.CylinderGeometry(0.42, 0.42, 0.84, 24), M.darkCastAlum, [-1.54, -0.96, 1.04], [0, 0, Math.PI / 2]);
  const acPulley = addMesh(gAc, P.createMultiRibPulleyGeo(0.30, 0.20, 6), M.satinBlack, [-2.16, -0.96, 1.04]);
  rotatingPulleys.push({ mesh: acPulley, ratio: 1.4 });

  const gAcEcv = registerPartGroup(77);
  addMesh(gAcEcv, new THREE.CylinderGeometry(0.082, 0.082, 0.18, 6), M.brass, [-1.10, -0.96, 1.04], [0, 0, Math.PI / 2]);
  addConnector(gAcEcv, [-0.94, -0.96, 1.04], [0, Math.PI / 2, 0], { w: 0.12, h: 0.12, d: 0.16, mat: M.sensorTeal });

  const gWp = registerPartGroup(50);
  const wpPulley = addMesh(gWp, P.createMultiRibPulleyGeo(0.28, 0.18, 6), M.satinBlack, [-2.16, -0.25, 0.32]);
  rotatingPulleys.push({ mesh: wpPulley, ratio: 1.5 });

  const gCrankP = registerPartGroup(51);
  const crPulley = addMesh(gCrankP, P.createMultiRibPulleyGeo(0.42, 0.22, 6), M.satinBlack, [-2.16, -0.92, 0.0]);
  // Harmonic damper rubber ring + central 22mm crank bolt
  addMesh(gCrankP, new THREE.TorusGeometry(0.28, 0.025, 8, 24), M.matteRubber, [-2.26, -0.92, 0.0], [0, Math.PI / 2, 0]);
  addHexBolt(gCrankP, [-2.26, -0.92, 0.0], [0, 0, Math.PI / 2], 1.45);
  rotatingPulleys.push({ mesh: crPulley, ratio: 1.0 });

  const gBelt = registerPartGroup(28);
  addMesh(gBelt, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
    new THREE.Vector3(-2.16, -0.92, -0.42), new THREE.Vector3(-2.16, -0.45, -0.24),
    new THREE.Vector3(-2.16, 0.30, 1.16), new THREE.Vector3(-2.16, 0.08, 1.38),
    new THREE.Vector3(-2.16, -0.96, 1.34), new THREE.Vector3(-2.16, -1.26, 1.04),
    new THREE.Vector3(-2.16, -1.34, 0.0)
  ], true), 72, 0.048, 8, true), M.beltMat);

  // ============================================================
  // G. EXHAUST (#49, #61), DETAILED O2 (#59, #60), CKP (#57), ECTS (#58),
  //    OIL FILTER (#64), OPS (#65), STARTER (#66), THERMOSTAT (#67), TRANSAXLE (#69, #75)
  // ============================================================
  const gExhFlange = registerPartGroup(49);
  addMesh(gExhFlange, new THREE.BoxGeometry(3.12, 0.30, 0.12), M.exhaustCast, [0, 0.70, -0.78]);
  cylX.forEach(cx => { addHexBolt(gExhFlange, [cx, 0.80, -0.85], [-Math.PI / 2, 0, 0], 0.85); });

  const gWcc = registerPartGroup(61);
  cylX.forEach(cx => {
    addMesh(gWcc, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
      new THREE.Vector3(cx, 0.70, -0.78), new THREE.Vector3(cx * 0.65, 0.42, -1.22), new THREE.Vector3(0, -0.15, -1.28)
    ]), 18, 0.14, 12, false), M.exhaustCast);
  });
  addMesh(gWcc, new THREE.CylinderGeometry(0.38, 0.32, 0.96, 22), M.exhaustCast, [0, -0.58, -1.28]);
  addMesh(gWcc, new THREE.CylinderGeometry(0.14, 0.14, 0.75, 16), M.exhaustCast, [0, -1.38, -1.28]);

  // #59 Upstream & #60 Downstream Detailed Heated O2 Sensors!
  const gO2Up = registerPartGroup(59);
  P.buildDetailedO2Sensor(gO2Up, addMesh, M, [0.22, 0.12, -1.34], [-0.55, 0, -0.45]);

  const gO2Down = registerPartGroup(60);
  P.buildDetailedO2Sensor(gO2Down, addMesh, M, [0.16, -1.26, -1.32], [-0.55, 0, -0.55]);

  // #57 Authentic Inductive CKP Sensor pointing straight at the 60-2 Reluctor Wheel!
  const gCkp = registerPartGroup(57);
  addMesh(gCkp, new THREE.CylinderGeometry(0.068, 0.062, 0.32, 16), M.satinBlack, [1.86, -0.92, 0.44], [Math.PI / 2, 0, 0]);
  addMesh(gCkp, new THREE.TorusGeometry(0.070, 0.011, 8, 16), M.knockGlow, [1.86, -0.92, 0.36]);
  addMesh(gCkp, new THREE.BoxGeometry(0.24, 0.16, 0.05), M.brushedSteel, [1.94, -0.92, 0.56]);
  addHexBolt(gCkp, [2.02, -0.92, 0.60], [Math.PI / 2, 0, 0], 0.85);
  addConnector(gCkp, [1.86, -0.92, 0.68], [0, 0, 0], { w: 0.13, h: 0.11, d: 0.18, mat: M.sensorTeal });

  // #58 Authentic Brass Coolant Temperature Sensor (ECTS)
  const gEcts = registerPartGroup(58);
  P.buildDetailedECTS(gEcts, addMesh, addConnector, M, [1.85, 0.38, 1.14]);

  // #64 Spin-On Oil Filter (fluted grip base) & #65 Authentic Brass Hex Oil Pressure Switch (OPS)
  const gOilF = registerPartGroup(64);
  addMesh(gOilF, new THREE.CylinderGeometry(0.24, 0.24, 0.44, 14), M.oilFilterBlue, [-0.85, -1.06, 0.86], [Math.PI / 2, 0, 0]);
  addMesh(gOilF, new THREE.TorusGeometry(0.23, 0.02, 8, 22), M.matteRubber, [-0.85, -1.06, 0.64]);

  const gOps = registerPartGroup(65);
  addMesh(gOps, new THREE.CylinderGeometry(0.052, 0.044, 0.12, 12), M.brass, [-0.42, -1.04, 0.72], [Math.PI / 2, 0, 0]);
  addMesh(gOps, new THREE.CylinderGeometry(0.088, 0.088, 0.08, 6), M.brass, [-0.42, -1.04, 0.82], [Math.PI / 2, 0, 0]);
  addMesh(gOps, new THREE.CylinderGeometry(0.072, 0.084, 0.10, 16), M.stainless, [-0.42, -1.04, 0.90], [Math.PI / 2, 0, 0]);
  addMesh(gOps, new THREE.CylinderGeometry(0.052, 0.065, 0.12, 14), M.sensorTeal, [-0.42, -1.04, 1.00], [Math.PI / 2, 0, 0]);

  // #66 Starter Motor + Upper Magnetic Solenoid + Copper B+ Stud
  const gStarter = registerPartGroup(66);
  addMesh(gStarter, new THREE.CylinderGeometry(0.23, 0.23, 0.88, 22), M.satinBlack, [1.05, -0.95, 0.86], [0, 0, Math.PI / 2]);
  addMesh(gStarter, new THREE.CylinderGeometry(0.125, 0.125, 0.46, 18), M.darkCastAlum, [1.18, -0.71, 0.96], [0, 0, Math.PI / 2]);
  addMesh(gStarter, new THREE.CylinderGeometry(0.025, 0.025, 0.09, 10), M.copper, [0.92, -0.71, 0.96], [0, 0, Math.PI / 2]);

  // #67 Thermostat Housing + Internal Wax-Pellet Valve & Coil Spring (visible in X-Ray!)
  const gThermo = registerPartGroup(67);
  addMesh(gThermo, new THREE.CylinderGeometry(0.19, 0.22, 0.32, 20), M.castAlum, [-0.85, -0.78, 1.48], [Math.PI / 2, 0, 0], { shell: true });
  addMesh(gThermo, new THREE.CylinderGeometry(0.045, 0.045, 0.18, 12), M.copper, [-0.85, -0.78, 1.42], [Math.PI / 2, 0, 0]);
  addMesh(gThermo, P.createHelicalSpringGeo(0.11, 0.18, 4, 0.014), M.stainless, [-0.85, -0.78, 1.44], [Math.PI / 2, 0, 0]);
  addHexBolt(gThermo, [-0.66, -0.78, 1.48], [Math.PI / 2, 0, 0], 0.85);
  addHexBolt(gThermo, [-1.04, -0.78, 1.48], [Math.PI / 2, 0, 0], 0.85);

  // #69 Transaxle & #75 Authentic Sector-Arc Inhibitor Switch + Dual Inductive Speed Sensors
  const gTrans = registerPartGroup(69);
  addMesh(gTrans, new THREE.CylinderGeometry(0.96, 0.86, 1.66, 24), M.darkCastAlum, [2.75, -0.45, 0.0], [0, 0, Math.PI / 2], { shell: true });
  addMesh(gTrans, new THREE.BoxGeometry(1.18, 1.12, 1.26), M.darkCastAlum, [3.38, -0.55, 0.0], [0, 0, 0], { shell: true });

  const gInhib = registerPartGroup(75);
  // Fan/sector-shaped P-R-N-D inhibitor switch + shift lever arm
  addMesh(gInhib, new THREE.CylinderGeometry(0.32, 0.32, 0.12, 18, 1, false, -0.9, 1.8), M.satinBlack, [3.15, 0.12, 0.05]);
  addMesh(gInhib, new THREE.BoxGeometry(0.36, 0.04, 0.08), M.brushedSteel, [3.26, 0.21, 0.14], [0, 0.4, 0]);
  addConnector(gInhib, [3.05, 0.20, -0.14], [0, 0, 0], { w: 0.24, h: 0.12, d: 0.16, mat: M.sensorTeal });
  // Flanged Input & Output Speed Sensors
  [[2.75, 0.12, 0.48], [3.55, 0.12, -0.35]].forEach(([sx, sy, sz]) => {
    addMesh(gInhib, new THREE.CylinderGeometry(0.065, 0.058, 0.22, 14), M.satinBlack, [sx, sy, sz]);
    addConnector(gInhib, [sx, sy + 0.14, sz], [0, 0, 0], { w: 0.11, h: 0.10, d: 0.14, mat: M.sensorTeal });
    addHexBolt(gInhib, [sx + 0.10, sy + 0.04, sz], [0, 0, 0], 0.72);
  });

  // ============================================================
  // H. COOLING (#33-#37, #68), A/C (#39-#42, #73), BRAKING (#43, #44, #71, #76),
  //    ELECTRICAL & SAFETY SENSORS (#29, #30, #46, #70, #72, #74, #45, #31, #32)
  // ============================================================
  const gRadCap = registerPartGroup(33, bayGroup);
  addMesh(gRadCap, new THREE.CylinderGeometry(0.22, 0.19, 0.34, 24), M.castAlum, [2.02, 0.22, 2.02]);
  addMesh(gRadCap, new THREE.CylinderGeometry(0.26, 0.26, 0.075, 28), [M.stainless, M.radCapTop, M.stainless], [2.02, 0.42, 2.02]);
  addMesh(gRadCap, new THREE.BoxGeometry(0.64, 0.055, 0.14), M.stainless, [2.02, 0.41, 2.02], [0, 0.45, 0]);

  const gRadHoses = registerPartGroup(34, bayGroup);
  addMesh(gRadHoses, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
    new THREE.Vector3(1.88, 0.56, 0.85), new THREE.Vector3(2.38, 0.50, 1.38), new THREE.Vector3(2.14, 0.28, 1.96)
  ]), 24, 0.125, 14, false), M.radHosePrint);
  addSpringClamp(gRadHoses, [2.18, 0.32, 1.84], [0.2, 0.6, 0], 0.138);
  addMesh(gRadHoses, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
    new THREE.Vector3(2.02, 0.18, 2.18), new THREE.Vector3(2.38, -0.02, 2.68), new THREE.Vector3(2.58, -0.15, 3.18)
  ]), 20, 0.135, 14, false), M.matteRubber);
  addSpringClamp(gRadHoses, [2.08, 0.14, 2.26], [0.2, 0.4, 0], 0.148);
  addMesh(gRadHoses, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.95, -0.82, 1.72), new THREE.Vector3(-1.35, -0.88, 2.38), new THREE.Vector3(-1.55, -0.92, 3.05)
  ]), 18, 0.13, 12, false), M.matteRubber);
  addSpringClamp(gRadHoses, [-1.06, -0.84, 1.92], [0.1, 0.5, 0], 0.142);

  const gCoolTank = registerPartGroup(35, bayGroup);
  addMesh(gCoolTank, new THREE.BoxGeometry(0.92, 0.95, 0.58), M.hdpeTank, [-0.10, -0.18, 2.58]);
  addMesh(gCoolTank, new THREE.CylinderGeometry(0.24, 0.24, 0.14, 24), [M.satinBlack, M.coolantCap, M.satinBlack], [-0.10, 0.36, 2.58]);
  addMesh(gCoolTank, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
    new THREE.Vector3(1.82, 0.28, 2.04), new THREE.Vector3(1.18, 0.18, 2.28),
    new THREE.Vector3(0.45, 0.08, 2.52), new THREE.Vector3(0.08, 0.26, 2.58)
  ]), 22, 0.032, 8, false), M.matteRubber);

  const gRad = registerPartGroup(36, bayGroup);
  addMesh(gRad, new THREE.BoxGeometry(6.1, 2.15, 0.26), M.radFins, [0.35, -0.25, 3.32], [0, 0, 0], { shell: true });
  addMesh(gRad, new THREE.BoxGeometry(6.25, 0.28, 0.40), M.intakeNylon, [0.35, 0.86, 3.32]);
  addMesh(gRad, new THREE.BoxGeometry(2.6, 1.85, 0.20), M.satinBlack, [0.85, -0.22, 3.08]);
  const fanHub = new THREE.Group();
  fanHub.position.set(0.85, -0.22, 2.94);
  gRad.add(fanHub);
  addMesh(fanHub, new THREE.CylinderGeometry(0.24, 0.24, 0.12, 18), M.satinBlack, [0, 0, 0], [Math.PI / 2, 0, 0]);
  for (let b = 0; b < 7; b++) {
    const ang = (b / 7) * Math.PI * 2;
    addMesh(fanHub, new THREE.BoxGeometry(0.18, 0.72, 0.03), M.satinBlack,
      [Math.cos(ang) * 0.46, Math.sin(ang) * 0.46, 0], [0, 0.35, ang - Math.PI / 2]);
  }

  const gCond = registerPartGroup(68, bayGroup);
  addMesh(gCond, new THREE.BoxGeometry(5.85, 1.95, 0.14), M.radFins, [0.35, -0.28, 3.68], [0, 0, 0], { shell: true });
  addMesh(gCond, new THREE.CylinderGeometry(0.14, 0.14, 1.85, 16), M.castAlum, [-2.68, -0.28, 3.68]);

  // #73 Authentic Bullet-Nose Ambient Air Temp Sensor (AAT) with Clip Bracket
  const gAat = registerPartGroup(73, bayGroup);
  addMesh(gAat, new THREE.BoxGeometry(0.12, 0.22, 0.04), M.brushedSteel, [0.35, -0.52, 3.76]);
  addMesh(gAat, new THREE.BoxGeometry(0.14, 0.12, 0.22), M.satinBlack, [0.35, -0.58, 3.88]);
  addMesh(gAat, new THREE.CylinderGeometry(0.028, 0.018, 0.18, 12), M.sensorTeal, [0.35, -0.58, 4.06], [Math.PI / 2, 0, 0]);

  const gHeater = registerPartGroup(37, bayGroup);
  for (let h = 0; h < 2; h++) {
    addMesh(gHeater, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
      new THREE.Vector3(1.12 + h * 0.22, 1.78, -2.68),
      new THREE.Vector3(1.38 + h * 0.22, 1.85 - h * 0.18, -1.85),
      new THREE.Vector3(1.62 + h * 0.15, 1.48 - h * 0.22, -1.05)
    ]), 20, 0.072, 10, false), M.matteRubber);
  }

  // #39 Authentic A/C Pressure Transducer (APT) on Aluminum T-Block + 3-Pin Triangular Plug
  const gApt = registerPartGroup(39, bayGroup);
  addMesh(gApt, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
    new THREE.Vector3(-2.68, -0.25, 1.62), new THREE.Vector3(-2.45, -0.58, 2.38),
    new THREE.Vector3(-1.82, -0.68, 2.68), new THREE.Vector3(-1.42, -0.78, 2.22)
  ]), 22, 0.055, 12, false), M.brushedSteel);
  addMesh(gApt, new THREE.BoxGeometry(0.18, 0.16, 0.18), M.castAlum, [-2.68, -0.22, 1.62]);
  addMesh(gApt, new THREE.CylinderGeometry(0.088, 0.088, 0.14, 6), M.stainless, [-2.68, -0.08, 1.62]);
  addMesh(gApt, new THREE.CylinderGeometry(0.072, 0.078, 0.12, 16), M.brushedSteel, [-2.68, 0.04, 1.62]);
  addConnector(gApt, [-2.68, 0.18, 1.62], [0, 0, 0], { w: 0.14, h: 0.18, d: 0.14, mat: M.sensorTeal });

  const gAcH = registerPartGroup(40, bayGroup);
  addMesh(gAcH, new THREE.CylinderGeometry(0.088, 0.082, 0.14, 18), M.acGreenCap, [-1.82, -0.56, 2.68]);

  const gAcL = registerPartGroup(41, bayGroup);
  addMesh(gAcL, new THREE.CylinderGeometry(0.20, 0.16, 0.36, 20), M.castAlum, [-0.32, 1.66, -2.28], [0.4, 0.3, -0.6]);
  addMesh(gAcL, new THREE.CylinderGeometry(0.065, 0.065, 0.09, 14), M.acTealCap, [-0.26, 1.74, -2.14], [Math.PI / 2, 0, 0]);

  const gTxv = registerPartGroup(42, bayGroup);
  addMesh(gTxv, new THREE.BoxGeometry(0.28, 0.48, 0.26), M.castAlum, [0.35, 1.88, -2.52]);
  addMesh(gTxv, new THREE.CylinderGeometry(0.14, 0.14, 0.18, 18), M.darkCastAlum, [0.35, 2.16, -2.52]);
  addHexBolt(gTxv, [0.35, 1.98, -2.38], [Math.PI / 2, 0, 0], 0.8);
  addHexBolt(gTxv, [0.35, 1.74, -2.38], [Math.PI / 2, 0, 0], 0.8);

  const gBat = registerPartGroup(29, bayGroup);
  addMesh(gBat, new THREE.BoxGeometry(1.42, 1.18, 1.02), M.foamSleeve, [4.22, 0.52, -0.32]);
  addMesh(gBat, new THREE.BoxGeometry(1.36, 0.14, 0.96), M.satinBlack, [4.22, 1.14, -0.32]);
  addMesh(gBat, new THREE.BoxGeometry(0.54, 0.22, 0.54), [M.satinBlack, M.satinBlack, M.batteryPlus, M.satinBlack, M.satinBlack, M.satinBlack], [3.86, 1.24, -0.58]);

  // #70 Authentic Split-Collar IBS Battery Sensor + Pinch Bolt + Shunt Module + Ground Strap!
  const gIbs = registerPartGroup(70, bayGroup);
  addMesh(gIbs, new THREE.CylinderGeometry(0.095, 0.095, 0.16, 18), M.brushedSteel, [4.55, 1.24, -0.12]);
  addHexBolt(gIbs, [4.55, 1.24, 0.02], [Math.PI / 2, 0, 0], 0.78);
  addMesh(gIbs, new THREE.BoxGeometry(0.32, 0.15, 0.24), M.satinBlack, [4.70, 1.24, -0.12]);
  addConnector(gIbs, [4.90, 1.24, -0.12], [0, Math.PI / 2, 0], { w: 0.10, h: 0.10, d: 0.14, mat: M.sensorTeal });

  const gFuse = registerPartGroup(30, bayGroup);
  addMesh(gFuse, new THREE.BoxGeometry(0.88, 0.95, 1.22), M.intakeNylon, [5.48, 0.42, -0.18]);
  addMesh(gFuse, new THREE.BoxGeometry(0.92, 0.10, 1.26), M.satinBlack, [5.48, 0.92, -0.18]);

  const gEcu = registerPartGroup(46, bayGroup);
  addMesh(gEcu, new THREE.BoxGeometry(0.28, 0.90, 0.84), M.darkCastAlum, [2.94, 0.92, -0.82]);
  addMesh(gEcu, new THREE.BoxGeometry(0.32, 0.28, 0.68), M.tealEcu, [2.94, 1.22, -0.82]);
  addMesh(gEcu, new THREE.BoxGeometry(0.34, 0.16, 0.62), M.satinBlack, [2.94, 1.40, -0.82]);

  const gEsc = registerPartGroup(43, bayGroup);
  addMesh(gEsc, new THREE.BoxGeometry(0.64, 0.72, 0.52), M.castAlum, [-2.22, 1.48, -2.42]);
  addMesh(gEsc, new THREE.CylinderGeometry(0.27, 0.27, 0.48, 24), M.escMotor, [-1.72, 1.44, -2.42], [Math.PI, Math.PI / 2, Math.PI / 2]);
  for (let p = 0; p < 4; p++) {
    addMesh(gEsc, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.90, 1.72 - p * 0.08, -2.30 + p * 0.04),
      new THREE.Vector3(-1.15, 1.78 - p * 0.09, -2.42),
      new THREE.Vector3(0.45, 1.70 - p * 0.08, -2.62),
      new THREE.Vector3(2.35, 1.56 - p * 0.06, -2.42)
    ]), 22, 0.018, 6, false), M.brushedSteel);
  }

  const gBrk = registerPartGroup(44, bayGroup);
  addMesh(gBrk, new THREE.CylinderGeometry(0.72, 0.72, 0.36, 28), M.satinBlack, [2.95, 1.52, -2.72], [Math.PI / 2, 0, 0]);
  addMesh(gBrk, new THREE.CylinderGeometry(0.17, 0.17, 0.68, 18), M.castAlum, [2.95, 1.52, -2.24], [Math.PI / 2, 0, 0]);
  addMesh(gBrk, new THREE.BoxGeometry(0.46, 0.44, 0.58), M.brakeFluidTank, [2.95, 1.88, -2.22]);
  addMesh(gBrk, new THREE.CylinderGeometry(0.17, 0.17, 0.11, 20), M.satinBlack, [2.95, 2.14, -2.14]);

  // #71 Brake Fluid Level Sensor + Internal Float Ring visible inside translucent tank!
  const gBrkLvl = registerPartGroup(71, bayGroup);
  addMesh(gBrkLvl, new THREE.TorusGeometry(0.08, 0.025, 8, 16), M.whiteValve, [2.88, 1.76, -2.18], [Math.PI / 2, 0, 0]);
  addConnector(gBrkLvl, [2.64, 1.76, -2.18], [0, -Math.PI / 2, 0], { w: 0.14, h: 0.14, d: 0.18, mat: M.sensorTeal });

  const gVacChk = registerPartGroup(76, bayGroup);
  addMesh(gVacChk, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
    new THREE.Vector3(1.65, 1.25, -0.95), new THREE.Vector3(1.95, 1.72, -1.68), new THREE.Vector3(2.58, 1.68, -2.48)
  ]), 18, 0.068, 10, false), M.matteRubber);
  addMesh(gVacChk, new THREE.CylinderGeometry(0.10, 0.10, 0.16, 16), M.whiteValve, [1.95, 1.72, -1.68], [0.9, 0.3, 0.4]);

  const gWash = registerPartGroup(45, bayGroup);
  addMesh(gWash, new THREE.CylinderGeometry(0.15, 0.18, 1.15, 18), M.hdpeTank, [-3.35, -0.25, 1.82]);
  addMesh(gWash, new THREE.CylinderGeometry(0.28, 0.28, 0.08, 26), M.blueWasherCap, [-3.35, 0.36, 1.82]);
  addMesh(gWash, new THREE.BoxGeometry(0.14, 0.06, 0.18), M.blueWasherCap, [-3.35, 0.36, 2.12]);

  const gGnd = registerPartGroup(31, chassisGroup);
  addMesh(gGnd, new THREE.BoxGeometry(0.06, 0.16, 0.28), M.brushedSteel, [-3.98, 1.48, -1.22]);
  addHexBolt(gGnd, [-3.94, 1.48, -1.22], [0, 0, -Math.PI / 2], 1.25);

  const gHorn = registerPartGroup(32, chassisGroup);
  addMesh(gHorn, new THREE.CylinderGeometry(0.24, 0.24, 0.11, 24), M.satinBlack, [-3.62, 1.28, -0.95], [0, 0, Math.PI / 2]);
  addConnector(gHorn, [-3.62, 1.04, -0.88], [0, 0, 0], { w: 0.12, h: 0.12, d: 0.16 });

  // #72 Front Impact Crash Sensors (Left & Right) with Potted Resin Block, Bolt & Yellow SRS Airbag Connector
  const gFis = registerPartGroup(72, chassisGroup);
  [1.95, -1.05].forEach(fx => {
    addMesh(gFis, new THREE.BoxGeometry(0.32, 0.05, 0.28), M.brushedSteel, [fx, 1.00, 3.45]);
    addMesh(gFis, new THREE.BoxGeometry(0.24, 0.16, 0.22), M.satinBlack, [fx, 1.09, 3.45]);
    addHexBolt(gFis, [fx, 1.18, 3.45], [0, 0, 0], 0.85);
    addConnector(gFis, [fx, 1.08, 3.24], [0, 0, 0], { w: 0.18, h: 0.14, d: 0.18, mat: M.airbagYellow });
  });

  // #74 Accordion Rubber-Bellows Hood Open Switch
  const gHoodSw = registerPartGroup(74, chassisGroup);
  addMesh(gHoodSw, new THREE.CylinderGeometry(0.08, 0.08, 0.06, 6), M.zincBolt, [-2.18, 1.08, 3.45]);
  for (let k = 0; k < 4; k++) {
    addMesh(gHoodSw, new THREE.TorusGeometry(0.055, 0.018, 8, 16), M.matteRubber, [-2.18, 1.13 + k * 0.036, 3.45], [Math.PI / 2, 0, 0]);
  }
  addMesh(gHoodSw, new THREE.CylinderGeometry(0.038, 0.042, 0.06, 12), M.sensorTeal, [-2.18, 1.28, 3.45]);

  // ============================================================
  // I. ENGINE BAY BODYWORK (STRUT TOWER, FIREWALL, COWL, BULKHEAD)
  // ============================================================
  addMesh(chassisGroup, new THREE.CylinderGeometry(0.72, 0.85, 2.4, 24), M.bodySilver, [-4.15, 0.42, -1.25], [0, 0, 0], { shell: true });
  addMesh(chassisGroup, new THREE.BoxGeometry(0.32, 2.25, 5.8), M.bodySilver, [-4.22, 0.22, 0.45], [0, 0, 0], { shell: true });
  addMesh(chassisGroup, new THREE.BoxGeometry(10.5, 3.2, 0.22), M.firewallMat, [0.55, 0.65, -2.95], [0, 0, 0], { shell: true });
  addMesh(chassisGroup, new THREE.BoxGeometry(10.6, 0.24, 0.92), M.cowlGrille, [0.55, 2.38, -2.65], [0.22, 0, 0], { shell: true });
  addMesh(chassisGroup, new THREE.BoxGeometry(10.6, 0.12, 0.14), M.matteRubber, [0.55, 2.26, -2.18], [0, 0, 0], { shell: true });
  addMesh(chassisGroup, new THREE.BoxGeometry(10.2, 0.26, 0.72), M.bodySilver, [0.55, 0.96, 3.56], [0, 0, 0], { shell: true });
  addMesh(chassisGroup, new THREE.BoxGeometry(4.2, 0.28, 0.68), M.intakeNylon, [-0.55, 0.97, 3.56], [0, 0, 0], { shell: true });
  addMesh(chassisGroup, new THREE.PlaneGeometry(0.68, 0.25), M.fanDecal, [-1.45, 1.12, 3.54], [-Math.PI / 2, 0, 0], { noShadow: true });
  addMesh(chassisGroup, new THREE.CylinderGeometry(0.11, 0.13, 0.18, 16), M.matteRubber, [-2.52, 1.12, 3.38]);

  return {
    root, bayGroup, chassisGroup, partGroups, shellMeshes, allMeshes,
    rotatingPulleys, crankGroup, camIntake, camExhaust,
    phaserIn: timingSys.phaserIn,
    phaserEx: timingSys.phaserEx,
    crankSprocket: timingSys.crankSprocket,
    updateTimingChain: timingSys.updateTimingChain,
    hpfpPlunger,
    throttleButterfly,
    pistons, conrods, sparkFlashes, fanHub, crankPhase
  };
};
