// ============================================================
// PRECISION MECHANICAL CAD COMPONENT LIBRARY (HYUNDAI G4FD)
// Real toothed sprockets, articulated moving timing chain links,
// 16 valve springs, 3-ring pistons, 60-2 tone wheel, active throttle
// butterfly, and authentic OEM geometry for all 18 sensors & valves.
// ============================================================
window.G4FDPrecision = (function () {

  // Generate true involute-style extruded sprocket gear geometry
  function createSprocketGearGeo(teeth, outerR, rootR, thickness, boreR = 0.05) {
    const shape = new THREE.Shape();
    const step = (Math.PI * 2) / teeth;
    for (let i = 0; i < teeth; i++) {
      const a0 = i * step;
      const a1 = a0 + step * 0.22;
      const a2 = a0 + step * 0.34;
      const a3 = a0 + step * 0.62;
      const a4 = a0 + step * 0.74;
      const pts = [
        [Math.cos(a0) * rootR, Math.sin(a0) * rootR],
        [Math.cos(a1) * rootR, Math.sin(a1) * rootR],
        [Math.cos(a2) * outerR, Math.sin(a2) * outerR],
        [Math.cos(a3) * outerR, Math.sin(a3) * outerR],
        [Math.cos(a4) * rootR, Math.sin(a4) * rootR]
      ];
      if (i === 0) shape.moveTo(pts[0][0], pts[0][1]);
      else shape.lineTo(pts[0][0], pts[0][1]);
      for (let k = 1; k < pts.length; k++) shape.lineTo(pts[k][0], pts[k][1]);
    }
    shape.closePath();
    if (boreR > 0) {
      const hole = new THREE.Path();
      hole.absarc(0, 0, boreR, 0, Math.PI * 2, true);
      shape.holes.push(hole);
    }
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: thickness, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.006, bevelSegments: 1, curveSegments: 8
    });
    geo.translate(0, 0, -thickness / 2);
    return geo;
  }

  // Generate 60-2 Crankshaft Reluctor Tone Wheel (with 2 missing teeth gap for TDC!)
  function createReluctorWheelGeo(outerR = 0.36, rootR = 0.31, thickness = 0.045) {
    const shape = new THREE.Shape();
    const teeth = 60;
    const step = (Math.PI * 2) / teeth;
    for (let i = 0; i < teeth; i++) {
      const missing = (i === 0 || i === 1);
      const rTip = missing ? rootR : outerR;
      const a0 = i * step;
      const a1 = a0 + step * 0.30;
      const a2 = a0 + step * 0.42;
      const a3 = a0 + step * 0.75;
      const a4 = a0 + step * 0.87;
      const pts = [
        [Math.cos(a0) * rootR, Math.sin(a0) * rootR],
        [Math.cos(a1) * rootR, Math.sin(a1) * rootR],
        [Math.cos(a2) * rTip, Math.sin(a2) * rTip],
        [Math.cos(a3) * rTip, Math.sin(a3) * rTip],
        [Math.cos(a4) * rootR, Math.sin(a4) * rootR]
      ];
      if (i === 0) shape.moveTo(pts[0][0], pts[0][1]);
      else shape.lineTo(pts[0][0], pts[0][1]);
      for (let k = 1; k < pts.length; k++) shape.lineTo(pts[k][0], pts[k][1]);
    }
    shape.closePath();
    const hole = new THREE.Path();
    hole.absarc(0, 0, 0.14, 0, Math.PI * 2, true);
    shape.holes.push(hole);
    const geo = new THREE.ExtrudeGeometry(shape, { depth: thickness, bevelEnabled: false });
    geo.translate(0, 0, -thickness / 2);
    return geo;
  }

  // Generate ovoid egg-shaped Camshaft Lobe geometry
  function createCamLobeGeo(baseR = 0.095, lift = 0.075, width = 0.085) {
    const shape = new THREE.Shape();
    const segs = 28;
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const lobeBump = Math.max(0, Math.cos(a));
      const r = baseR + lift * Math.pow(lobeBump, 2.4);
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      if (i === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    }
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: width, bevelEnabled: true, bevelThickness: 0.006, bevelSize: 0.005, bevelSegments: 1
    });
    geo.translate(0, 0, -width / 2);
    return geo;
  }

  // Generate 3-Lobe Fuel Pump Drive Cam (for GDI HPFP on exhaust camshaft!)
  function createTriLobeCamGeo(baseR = 0.10, lift = 0.042, width = 0.12) {
    const shape = new THREE.Shape();
    const segs = 42;
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const r = baseR + lift * (0.5 + 0.5 * Math.cos(a * 3));
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      if (i === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    }
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, { depth: width, bevelEnabled: true, bevelThickness: 0.005, bevelSize: 0.004, bevelSegments: 1 });
    geo.translate(0, 0, -width / 2);
    return geo;
  }

  // Generate Helical Coil Spring geometry (for 16 valve springs + HPFP return spring)
  function createHelicalSpringGeo(radius, height, turns, wireR = 0.012) {
    const pts = [];
    const steps = turns * 12;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const a = t * turns * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * radius, (t - 0.5) * height, Math.sin(a) * radius));
    }
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), steps, wireR, 6, false);
  }

  // Generate Multi-Ribbed Pulley Profile via LatheGeometry
  function createMultiRibPulleyGeo(radius, width, ribs = 6) {
    const pts = [];
    const hw = width / 2;
    const flangeR = radius + 0.025;
    pts.push(new THREE.Vector2(radius * 0.35, -hw));
    pts.push(new THREE.Vector2(flangeR, -hw));
    pts.push(new THREE.Vector2(flangeR, -hw + 0.018));
    const usable = width - 0.036;
    const pitch = usable / ribs;
    for (let i = 0; i < ribs; i++) {
      const y0 = -hw + 0.018 + i * pitch;
      pts.push(new THREE.Vector2(radius - 0.014, y0 + pitch * 0.25));
      pts.push(new THREE.Vector2(radius, y0 + pitch * 0.50));
      pts.push(new THREE.Vector2(radius - 0.014, y0 + pitch * 0.75));
    }
    pts.push(new THREE.Vector2(flangeR, hw - 0.018));
    pts.push(new THREE.Vector2(flangeR, hw));
    pts.push(new THREE.Vector2(radius * 0.35, hw));
    const geo = new THREE.LatheGeometry(pts, 30);
    geo.rotateZ(Math.PI / 2);
    return geo;
  }

  // Build Complete High-Detail Timing Chain & Dual-CVVT Assembly (#63)
  function buildTimingChainSystem(parent, addMesh, addHexBolt, M) {
    const xChain = -1.84;

    // 1) Intake & Exhaust 28-Tooth CVVT Phaser Sprockets (orient in YZ plane)
    const camGearGeo = createSprocketGearGeo(28, 0.275, 0.232, 0.075, 0.06);
    camGearGeo.rotateY(Math.PI / 2);

    const buildCvvtPhaser = (zPos) => {
      const g = new THREE.Group();
      g.position.set(xChain, 1.15, zPos);
      g.userData.partId = 63;
      addMesh(g, camGearGeo, M.brushedSteel, [0, 0, 0]);
      // Stepped CVVT hydraulic vane housing on outer face
      addMesh(g, new THREE.CylinderGeometry(0.195, 0.205, 0.095, 24), M.darkCastAlum, [-0.055, 0, 0], [0, 0, Math.PI / 2]);
      addMesh(g, new THREE.CylinderGeometry(0.155, 0.155, 0.025, 24), M.stainless, [-0.102, 0, 0], [0, 0, Math.PI / 2]);
      // 5 Torx face bolts around CVVT rotor cover
      for (let k = 0; k < 5; k++) {
        const a = (k / 5) * Math.PI * 2;
        addMesh(g, new THREE.CylinderGeometry(0.018, 0.018, 0.025, 6), M.zincBolt,
          [-0.112, Math.cos(a) * 0.12, Math.sin(a) * 0.12], [0, 0, Math.PI / 2], { noShadow: true });
      }
      // Central cam phaser hex bolt
      addMesh(g, new THREE.CylinderGeometry(0.052, 0.052, 0.04, 6), M.zincBolt, [-0.115, 0, 0], [0, 0, Math.PI / 2]);
      parent.add(g);
      return g;
    };

    const phaserIn = buildCvvtPhaser(0.34);
    const phaserEx = buildCvvtPhaser(-0.34);

    // 2) 14-Tooth Crankshaft Timing Sprocket at bottom
    const crankGearGeo = createSprocketGearGeo(14, 0.155, 0.118, 0.08, 0.05);
    crankGearGeo.rotateY(Math.PI / 2);
    const crankSprocket = new THREE.Group();
    crankSprocket.position.set(xChain, -0.92, 0.0);
    crankSprocket.userData.partId = 63;
    addMesh(crankSprocket, crankGearGeo, M.brushedSteel, [0, 0, 0]);
    parent.add(crankSprocket);

    // 3) Exact Closed Timing Chain Path wrapping the 3 gears
    const chainPts = [];
    // Top arc over Exhaust gear (-Z) -> Intake gear (+Z)
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * 0.92 - (i / 8) * (Math.PI * 0.42);
      chainPts.push(new THREE.Vector3(xChain, 1.15 + Math.sin(a) * 0.258, -0.34 - Math.cos(a) * 0.258));
    }
    chainPts.push(new THREE.Vector3(xChain, 1.408, 0.0));
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * 0.50 - (i / 8) * (Math.PI * 0.58);
      chainPts.push(new THREE.Vector3(xChain, 1.15 + Math.sin(a) * 0.258, 0.34 + Math.cos(a) * 0.258));
    }
    // Right/Front tensioner curved run down to Crank sprocket
    chainPts.push(new THREE.Vector3(xChain, 0.55, 0.44));
    chainPts.push(new THREE.Vector3(xChain, 0.02, 0.33));
    chainPts.push(new THREE.Vector3(xChain, -0.52, 0.22));
    // Bottom wrap around Crank sprocket
    for (let i = 0; i <= 8; i++) {
      const a = -0.15 - (i / 8) * (Math.PI - 0.30);
      chainPts.push(new THREE.Vector3(xChain, -0.92 + Math.sin(a) * 0.142, Math.cos(a) * 0.142));
    }
    // Left/Rear straight fixed-guide run back up to Exhaust gear
    chainPts.push(new THREE.Vector3(xChain, -0.45, -0.24));
    chainPts.push(new THREE.Vector3(xChain, 0.18, -0.42));
    chainPts.push(new THREE.Vector3(xChain, 0.72, -0.56));

    const chainCurve = new THREE.CatmullRomCurve3(chainPts, true, 'catmullrom', 0.25);

    // 4) 72 Articulated Steel Timing Chain Links (hourglass side plates + roller pins!)
    const numLinks = 72;
    const linkOuterGeo = new THREE.BoxGeometry(0.082, 0.036, 0.058);
    const linkInnerGeo = new THREE.BoxGeometry(0.056, 0.030, 0.056);
    const pinGeo = new THREE.CylinderGeometry(0.011, 0.011, 0.095, 8);
    pinGeo.rotateZ(Math.PI / 2);

    const chainLinks = [];
    for (let i = 0; i < numLinks; i++) {
      const lg = new THREE.Group();
      lg.userData.partId = 63;
      const isOuter = (i % 2 === 0);
      // Darker blued-steel outer plates + bright hardened inner links + shiny roller pins
      addMesh(lg, isOuter ? linkOuterGeo : linkInnerGeo, isOuter ? M.satinBlack : M.brushedSteel, [0, 0, 0], [0, 0, 0], { noShadow: true });
      addMesh(lg, pinGeo, M.stainless, [0, 0, 0.022], [0, 0, 0], { noShadow: true });
      addMesh(lg, pinGeo, M.stainless, [0, 0, -0.022], [0, 0, 0], { noShadow: true });
      parent.add(lg);
      chainLinks.push({ group: lg, baseU: i / numLinks });
    }

    // Helper to position all 72 links along curve with exact tangent orientation
    const _pt = new THREE.Vector3();
    const _tan = new THREE.Vector3();
    function updateTimingChain(phaseU) {
      for (let i = 0; i < chainLinks.length; i++) {
        const u = (chainLinks[i].baseU + phaseU) % 1.0;
        const uSafe = u < 0 ? u + 1.0 : u;
        chainCurve.getPointAt(uSafe, _pt);
        chainCurve.getTangentAt(uSafe, _tan);
        chainLinks[i].group.position.copy(_pt);
        // Align link +Z axis with curve tangent in YZ plane
        const angleX = Math.atan2(-_tan.y, _tan.z);
        chainLinks[i].group.rotation.set(angleX, 0, 0);
      }
    }
    updateTimingChain(0);

    // 5) Curved Black Nylon Fixed Chain Guide (Rear/-Z side)
    const fixedGuideCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(xChain, 0.78, -0.62),
      new THREE.Vector3(xChain, 0.16, -0.49),
      new THREE.Vector3(xChain, -0.52, -0.31)
    ]);
    addMesh(parent, new THREE.TubeGeometry(fixedGuideCurve, 20, 0.048, 8, false), M.intakeNylon);
    addHexBolt(parent, [xChain - 0.06, 0.62, -0.60], [0, 0, Math.PI / 2], 0.9);
    addHexBolt(parent, [xChain - 0.06, -0.36, -0.38], [0, 0, Math.PI / 2], 0.9);

    // 6) Pivoting Curved Chain Tensioner Arm (Front/+Z side) + Cast-Aluminum Hydraulic Ratchet Tensioner!
    const tensArmCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(xChain, 0.68, 0.54),
      new THREE.Vector3(xChain, 0.05, 0.41),
      new THREE.Vector3(xChain, -0.62, 0.28)
    ]);
    addMesh(parent, new THREE.TubeGeometry(tensArmCurve, 20, 0.052, 8, false), M.intakeNylon);
    // Pivot bolt at bottom of tensioner arm
    addHexBolt(parent, [xChain - 0.06, -0.58, 0.28], [0, 0, Math.PI / 2], 1.1);
    // Hydraulic Chain Tensioner body pushing the upper-middle of tensioner arm
    const htGroup = new THREE.Group();
    htGroup.position.set(xChain, 0.26, 0.62);
    htGroup.userData.partId = 63;
    addMesh(htGroup, new THREE.BoxGeometry(0.11, 0.26, 0.24), M.castAlum, [0, 0, 0]);
    // Ratchet-toothed steel plunger extending inward toward the curved arm
    addMesh(htGroup, new THREE.CylinderGeometry(0.036, 0.036, 0.22, 12), M.stainless, [0, -0.02, -0.14], [Math.PI / 2, 0, 0]);
    addMesh(htGroup, new THREE.BoxGeometry(0.04, 0.06, 0.08), M.zincBolt, [0, 0.06, -0.08]); // Ratchet pawl
    addHexBolt(htGroup, [-0.06, 0.08, 0.04], [0, 0, Math.PI / 2], 0.85);
    addHexBolt(htGroup, [-0.06, -0.08, 0.04], [0, 0, Math.PI / 2], 0.85);
    parent.add(htGroup);

    return { phaserIn, phaserEx, crankSprocket, updateTimingChain };
  }

  // Build Detailed 3-Ring Grooved Piston + Sculpted I-Beam Connecting Rod + 16 Helical Valve Springs
  function buildDetailedPiston(parent, addMesh, M, cx) {
    const g = new THREE.Group();
    g.position.set(cx, 0, 0);
    g.userData.partId = 62;
    // Piston crown & skirt
    addMesh(g, new THREE.CylinderGeometry(0.30, 0.296, 0.34, 28), M.stainless, [0, 0, 0]);
    // Valve relief pockets on top crown
    addMesh(g, new THREE.CylinderGeometry(0.08, 0.08, 0.02, 14), M.darkCastAlum, [0, 0.168, 0.11], [0, 0, 0], { noShadow: true });
    addMesh(g, new THREE.CylinderGeometry(0.08, 0.08, 0.02, 14), M.darkCastAlum, [0, 0.168, -0.11], [0, 0, 0], { noShadow: true });
    // 3 Precision Piston Ring Grooves (2 Compression Rings + 1 Oil Control Ring)
    [0.11, 0.065, 0.015].forEach((ry, idx) => {
      addMesh(g, new THREE.TorusGeometry(0.301, 0.008, 6, 28), idx === 2 ? M.copper : M.satinBlack, [0, ry, 0], [Math.PI / 2, 0, 0], { noShadow: true });
    });
    // Wrist pin (Gudgeon pin)
    addMesh(g, new THREE.CylinderGeometry(0.062, 0.062, 0.56, 14), M.brushedSteel, [0, -0.06, 0], [0, 0, Math.PI / 2], { noShadow: true });
    parent.add(g);
    return g;
  }

  function buildDetailedConrod(parent, addMesh, M, cx) {
    const g = new THREE.Group();
    g.position.set(cx, -0.45, 0);
    g.userData.partId = 62;
    // I-beam shaft
    addMesh(g, new THREE.BoxGeometry(0.055, 0.74, 0.095), M.brushedSteel, [0, 0, 0], [0, 0, 0], { noShadow: true });
    addMesh(g, new THREE.BoxGeometry(0.11, 0.68, 0.024), M.darkCastAlum, [0, 0, 0.045], [0, 0, 0], { noShadow: true });
    addMesh(g, new THREE.BoxGeometry(0.11, 0.68, 0.024), M.darkCastAlum, [0, 0, -0.045], [0, 0, 0], { noShadow: true });
    // Big-end bearing journal & rod cap with 2 rod bolts
    addMesh(g, new THREE.CylinderGeometry(0.135, 0.135, 0.13, 18), M.darkCastAlum, [0, -0.39, 0], [0, 0, Math.PI / 2], { noShadow: true });
    addMesh(g, new THREE.CylinderGeometry(0.024, 0.024, 0.14, 6), M.zincBolt, [0, -0.41, 0.135], [0, 0, 0], { noShadow: true });
    addMesh(g, new THREE.CylinderGeometry(0.024, 0.024, 0.14, 6), M.zincBolt, [0, -0.41, -0.135], [0, 0, 0], { noShadow: true });
    parent.add(g);
    return g;
  }

  // Build 16 Helical Valve Springs & Lifter Buckets under Intake & Exhaust Camshafts
  function build16ValveSprings(parent, addMesh, M, cylX) {
    const springGeo = createHelicalSpringGeo(0.068, 0.24, 5, 0.011);
    const bucketGeo = new THREE.CylinderGeometry(0.078, 0.078, 0.07, 14);
    cylX.forEach(cx => {
      [-0.12, 0.12].forEach(dx => {
        // 2 Intake valves (+Z) + 2 Exhaust valves (-Z) per cylinder = 16V DOHC!
        addMesh(parent, springGeo, M.brushedSteel, [cx + dx, 0.86, 0.30], [0.22, 0, 0], { noShadow: true });
        addMesh(parent, bucketGeo, M.stainless, [cx + dx, 0.99, 0.33], [0.22, 0, 0], { noShadow: true });
        addMesh(parent, springGeo, M.brushedSteel, [cx + dx, 0.86, -0.30], [-0.22, 0, 0], { noShadow: true });
        addMesh(parent, bucketGeo, M.stainless, [cx + dx, 0.99, -0.33], [-0.22, 0, 0], { noShadow: true });
      });
    });
  }

  // Build Authentic OEM OCV Solenoid Valve (Spool Barrel + 5 Oil Ports + Mesh Screens + Flange + Coil + 2-Pin Plug)
  function buildDetailedOCV(parent, addMesh, addHexBolt, addConnector, M, pos, rot) {
    const g = new THREE.Group();
    g.position.set(...pos);
    g.rotation.set(...rot);
    if (parent.userData && parent.userData.partId !== undefined) g.userData.partId = parent.userData.partId;
    // Internal machined aluminum spool barrel (visible in X-Ray & Exploded!)
    addMesh(g, new THREE.CylinderGeometry(0.062, 0.062, 0.42, 18), M.stainless, [0, 0, -0.26], [Math.PI / 2, 0, 0]);
    // 3 Oil control land grooves + stainless mesh filter rings
    [-0.18, -0.28, -0.38].forEach(oz => {
      addMesh(g, new THREE.CylinderGeometry(0.065, 0.065, 0.045, 16), M.brass, [0, 0, oz], [Math.PI / 2, 0, 0], { noShadow: true });
    });
    // Viton sealing O-ring
    addMesh(g, new THREE.TorusGeometry(0.068, 0.012, 8, 18), M.satinBlack, [0, 0, -0.05]);
    // Offset mounting bracket ear + 10mm hex bolt
    addMesh(g, new THREE.BoxGeometry(0.10, 0.22, 0.036), M.brushedSteel, [0, 0.09, -0.02]);
    addHexBolt(g, [0, 0.16, 0.01], [Math.PI / 2, 0, 0], 0.85);
    // Crimped steel solenoid canister
    addMesh(g, new THREE.CylinderGeometry(0.105, 0.105, 0.24, 20), M.castAlum, [0, 0, 0.10], [Math.PI / 2, 0, 0]);
    addMesh(g, new THREE.CylinderGeometry(0.098, 0.098, 0.12, 20), M.satinBlack, [0, 0, 0.24], [Math.PI / 2, 0, 0]);
    // 2-Pin waterproof plug
    addConnector(g, [0, 0, 0.36], [0, 0, 0], { w: 0.15, h: 0.13, d: 0.20 });
    parent.add(g);
    return g;
  }

  // Build Authentic OEM Camshaft Position Sensor (CMP, 39350-2B030)
  function buildDetailedCMP(parent, addMesh, addHexBolt, addConnector, M, pos, rot, yellowSeal = true) {
    const g = new THREE.Group();
    g.position.set(...pos);
    g.rotation.set(...rot);
    if (parent.userData && parent.userData.partId !== undefined) g.userData.partId = parent.userData.partId;
    // Cylindrical Hall probe + Viton O-ring penetrating cylinder head
    addMesh(g, new THREE.CylinderGeometry(0.068, 0.062, 0.24, 16), M.satinBlack, [-0.14, 0, 0], [0, 0, Math.PI / 2]);
    addMesh(g, new THREE.TorusGeometry(0.072, 0.012, 8, 16), M.brass, [-0.05, 0, 0], [0, Math.PI / 2, 0]);
    // Molded body with offset brass-bushed bolt mounting ear
    addMesh(g, new THREE.BoxGeometry(0.14, 0.22, 0.16), M.satinBlack, [0.02, 0, 0]);
    addMesh(g, new THREE.CylinderGeometry(0.055, 0.055, 0.05, 14), M.brass, [0.02, 0.13, 0], [0, 0, Math.PI / 2]);
    addHexBolt(g, [0.06, 0.13, 0], [0, 0, -Math.PI / 2], 0.78);
    // 3-Pin connector with bright yellow silicone seal
    addConnector(g, [0.16, 0, 0], [0, Math.PI / 2, 0], { w: 0.16, h: 0.13, d: 0.18, yellowSeal });
    parent.add(g);
    return g;
  }

  // Build Authentic Donut-Shaped Knock Sensor (39250-2B000) with Pigtail & 2-Pin Plug
  function buildDetailedKnockSensor(parent, addMesh, addHexBolt, addConnector, M, pos) {
    const g = new THREE.Group();
    g.position.set(...pos);
    g.userData.partId = 53;
    // Donut piezoelectric body + stepped steel core bushing + M8 flange bolt
    addMesh(g, new THREE.CylinderGeometry(0.21, 0.22, 0.13, 28), M.knockGlow, [0, 0, 0], [Math.PI / 2, 0, 0]);
    addMesh(g, new THREE.CylinderGeometry(0.095, 0.095, 0.15, 18), M.stainless, [0, 0, 0.01], [Math.PI / 2, 0, 0]);
    addHexBolt(g, [0, 0, 0.09], [Math.PI / 2, 0, 0], 1.15);
    // Molded side cable exit neck + ribbed strain relief + pigtail lead + 2-pin plug
    addMesh(g, new THREE.BoxGeometry(0.16, 0.11, 0.10), M.knockGlow, [0.22, 0.02, 0.01]);
    addMesh(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.29, 0.02, 0.01),
      new THREE.Vector3(0.46, 0.08, 0.04),
      new THREE.Vector3(0.58, 0.22, 0.05)
    ]), 14, 0.024, 8, false), M.corrugatedLoom);
    addConnector(g, [0.60, 0.30, 0.05], [-Math.PI / 2, 0, 0], { w: 0.13, h: 0.11, d: 0.16, yellowSeal: true });
    parent.add(g);
    return g;
  }

  // Build Authentic Bosch/Kefico MAP/IAT Combo Sensor (39300-2B000)
  function buildDetailedMAPSensor(parent, addMesh, addHexBolt, addConnector, M, pos) {
    const g = new THREE.Group();
    g.position.set(...pos);
    g.userData.partId = 17;
    // Internal probe snout + dual O-rings + exposed NTC IAT bead cage (visible in X-Ray/Exploded!)
    addMesh(g, new THREE.CylinderGeometry(0.062, 0.055, 0.22, 16), M.satinBlack, [0, 0, -0.16], [Math.PI / 2, 0, 0]);
    addMesh(g, new THREE.TorusGeometry(0.065, 0.011, 8, 16), M.sensorTeal, [0, 0, -0.10]);
    addMesh(g, new THREE.SphereGeometry(0.024, 10, 10), M.copper, [0, 0, -0.27]); // IAT thermistor bead
    // Flat trapezoidal Bosch sensor body + offset 10mm bolt flange ear
    addMesh(g, new THREE.BoxGeometry(0.28, 0.22, 0.14), M.satinBlack, [0, 0, 0]);
    addMesh(g, new THREE.CylinderGeometry(0.065, 0.065, 0.06, 14), M.satinBlack, [-0.18, 0.06, -0.02], [Math.PI / 2, 0, 0]);
    addHexBolt(g, [-0.18, 0.06, 0.02], [Math.PI / 2, 0, 0], 0.8);
    // 4-pin oval connector housing
    addConnector(g, [0.02, -0.02, 0.16], [0.15, 0, 0], { w: 0.20, h: 0.13, d: 0.18, mat: M.sensorTeal });
    parent.add(g);
    return g;
  }

  // Build Authentic Heated Oxygen Sensor (O2 B1S1 / B1S2) with Perforated Thimble, 22mm Hex & Barrel
  function buildDetailedO2Sensor(parent, addMesh, M, pos, rot) {
    const g = new THREE.Group();
    g.position.set(...pos);
    g.rotation.set(...rot);
    if (parent.userData && parent.userData.partId !== undefined) g.userData.partId = parent.userData.partId;
    // Perforated stainless exhaust sensing thimble (inside exhaust pipe in X-Ray!)
    addMesh(g, new THREE.CylinderGeometry(0.042, 0.036, 0.16, 14), M.stainless, [0, -0.14, 0]);
    // Threaded M18 bung + 22mm hex wrench nut
    addMesh(g, new THREE.CylinderGeometry(0.062, 0.062, 0.08, 14), M.brushedSteel, [0, -0.04, 0]);
    addMesh(g, new THREE.CylinderGeometry(0.095, 0.095, 0.075, 6), M.stainless, [0, 0.035, 0]);
    // Stepped double-crimped stainless sensor body
    addMesh(g, new THREE.CylinderGeometry(0.068, 0.072, 0.16, 18), M.stainless, [0, 0.15, 0]);
    addMesh(g, new THREE.CylinderGeometry(0.056, 0.062, 0.12, 16), M.sensorTeal, [0, 0.28, 0]);
    // Ribbed high-temp rubber boot + 4-wire heat-sleeved pigtail
    addMesh(g, new THREE.CylinderGeometry(0.048, 0.058, 0.09, 14), M.matteRubber, [0, 0.37, 0]);
    addMesh(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.41, 0), new THREE.Vector3(0.04, 0.56, 0.08), new THREE.Vector3(0.08, 0.72, 0.24)
    ]), 14, 0.022, 8, false), M.corrugatedLoom);
    parent.add(g);
    return g;
  }

  // Build Authentic Brass Coolant Temperature Sensor (ECTS, 39220-38030)
  function buildDetailedECTS(parent, addMesh, addConnector, M, pos) {
    const g = new THREE.Group();
    g.position.set(...pos);
    g.userData.partId = 58;
    // Cast aluminum water outlet housing block
    addMesh(g, new THREE.BoxGeometry(0.36, 0.30, 0.32), M.castAlum, [0, 0.08, -0.18]);
    // Tapered brass NTC probe tip inside coolant passage
    addMesh(g, new THREE.CylinderGeometry(0.045, 0.028, 0.16, 14), M.brass, [0, 0, -0.08], [Math.PI / 2, 0, 0]);
    // Copper crush washer + 19mm machined brass hex nut
    addMesh(g, new THREE.CylinderGeometry(0.078, 0.078, 0.018, 16), M.copper, [0, 0, 0.01], [Math.PI / 2, 0, 0]);
    addMesh(g, new THREE.CylinderGeometry(0.082, 0.082, 0.075, 6), M.brass, [0, 0, 0.055], [Math.PI / 2, 0, 0]);
    // Keyed 2-pin oval plastic connector body
    addConnector(g, [0, 0, 0.18], [0, 0, 0], { w: 0.13, h: 0.11, d: 0.18, mat: M.sensorTeal });
    parent.add(g);
    return g;
  }

  // Build Authentic GDI Direct Injector (#54) with Teflon Nozzle Tip, Solenoid & Clip
  function buildDetailedGDIInjector(parent, addMesh, M, pos) {
    const g = new THREE.Group();
    g.position.set(...pos);
    g.rotation.set(0.55, 0, 0);
    g.userData.partId = 54;
    // Stainless combustion nozzle tip + white PTFE combustion seal ring
    addMesh(g, new THREE.CylinderGeometry(0.036, 0.032, 0.18, 14), M.stainless, [0, -0.22, 0]);
    addMesh(g, new THREE.TorusGeometry(0.036, 0.008, 6, 14), M.whiteValve, [0, -0.26, 0], [Math.PI / 2, 0, 0]);
    // Stepped stainless mid-barrel + molded solenoid body
    addMesh(g, new THREE.CylinderGeometry(0.068, 0.055, 0.22, 16), M.injGold, [0, -0.02, 0]);
    addMesh(g, new THREE.CylinderGeometry(0.048, 0.048, 0.12, 14), M.stainless, [0, 0.14, 0]);
    // Blue Viton upper fuel rail O-ring
    addMesh(g, new THREE.TorusGeometry(0.050, 0.010, 6, 14), M.blueWasherCap, [0, 0.18, 0], [Math.PI / 2, 0, 0]);
    // Angled 2-pin electrical socket
    addMesh(g, new THREE.BoxGeometry(0.09, 0.11, 0.12), M.satinBlack, [0, 0.06, 0.08], [0.4, 0, 0]);
    parent.add(g);
    return g;
  }

  // Build Authentic Electronic Throttle Body (#18) with LIVE ANIMATED Brass Butterfly Plate!
  function buildDetailedThrottleBody(parent, addMesh, addHexBolt, M, pos) {
    const g = new THREE.Group();
    g.position.set(...pos);
    g.userData.partId = 18;
    // Outer machined aluminum venturi housing (hollow tube look via thick ring + dark inner bore!)
    addMesh(g, new THREE.CylinderGeometry(0.34, 0.34, 0.44, 28, 1, true), M.castAlum, [0, 0, 0], [0, 0, Math.PI / 2]);
    addMesh(g, new THREE.TorusGeometry(0.31, 0.038, 10, 28), M.castAlum, [0.22, 0, 0], [0, Math.PI / 2, 0]);
    addMesh(g, new THREE.TorusGeometry(0.31, 0.038, 10, 28), M.castAlum, [-0.22, 0, 0], [0, Math.PI / 2, 0]);
    // Mounting square flange + 4 corner hex bolts
    addMesh(g, new THREE.BoxGeometry(0.08, 0.72, 0.72), M.castAlum, [-0.19, 0, 0]);
    [[-0.19, 0.28, 0.28], [-0.19, 0.28, -0.28], [-0.19, -0.28, 0.28], [-0.19, -0.28, -0.28]].forEach(bp => {
      addHexBolt(g, bp, [0, 0, -Math.PI / 2], 0.85);
    });
    // DC Drive Motor cylindrical barrel underneath throttle bore
    addMesh(g, new THREE.CylinderGeometry(0.14, 0.14, 0.36, 18), M.darkCastAlum, [0.02, -0.34, -0.14], [Math.PI / 2, 0, 0]);
    // Live Rotating Brass Butterfly Valve Plate + Stainless Shaft!
    const butterflyGroup = new THREE.Group();
    butterflyGroup.position.set(0.04, 0, 0);
    butterflyGroup.userData.partId = 18;
    addMesh(butterflyGroup, new THREE.CylinderGeometry(0.024, 0.024, 0.62, 10), M.stainless, [0, 0, 0], [Math.PI / 2, 0, 0]);
    addMesh(butterflyGroup, new THREE.CylinderGeometry(0.26, 0.26, 0.018, 24), M.brass, [0, 0, 0], [0, 0, Math.PI / 2]);
    g.add(butterflyGroup);
    parent.add(g);
    return butterflyGroup;
  }

  return {
    createSprocketGearGeo,
    createReluctorWheelGeo,
    createCamLobeGeo,
    createTriLobeCamGeo,
    createHelicalSpringGeo,
    createMultiRibPulleyGeo,
    buildTimingChainSystem,
    buildDetailedPiston,
    buildDetailedConrod,
    build16ValveSprings,
    buildDetailedOCV,
    buildDetailedCMP,
    buildDetailedKnockSensor,
    buildDetailedMAPSensor,
    buildDetailedO2Sensor,
    buildDetailedECTS,
    buildDetailedGDIInjector,
    buildDetailedThrottleBody
  };
})();
