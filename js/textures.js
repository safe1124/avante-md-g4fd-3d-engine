// ============================================================
// PROCEDURAL PBR TEXTURES & STUDIO/DAYLIGHT HDR ENVIRONMENT
// Designed directly from Hyundai Avante MD 1.6 GDI (G4FD) photos
// ============================================================
window.G4FDTextures = (function () {
  function makeCanvas(w, h) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    return c;
  }

  function canvasTex(c, repeatX = 1, repeatY = 1, srgb = true) {
    const t = new THREE.CanvasTexture(c);
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(repeatX, repeatY);
    t.anisotropy = 8;
    if (srgb) t.encoding = THREE.sRGBEncoding;
    t.needsUpdate = true;
    return t;
  }

  // Deterministic pseudo-random for crisp repeatable micro-grain
  function seededRand(seed) {
    let s = seed % 2147483647;
    if (s <= 0) s += 2147483646;
    return () => (s = (s * 16807) % 2147483647) / 2147483647;
  }

  // 1) Photorealistic Daylight + Studio IBL Environment Map via PMREMGenerator
  function buildStudioEnvironment(renderer, lightingMode = 'daylight') {
    const pmrem = new THREE.PMREMGenerator(renderer);
    pmrem.compileEquirectangularShader();

    const envScene = new THREE.Scene();
    const skyCol = lightingMode === 'daylight' ? 0xdbeafe : (lightingMode === 'studio' ? 0x1e293b : 0x090d16);
    envScene.background = new THREE.Color(skyCol);

    // Gradient sky dome
    const domeCanvas = makeCanvas(512, 256);
    const dctx = domeCanvas.getContext('2d');
    const grad = dctx.createLinearGradient(0, 0, 0, 256);
    if (lightingMode === 'daylight') {
      grad.addColorStop(0.0, '#8ba3c4');
      grad.addColorStop(0.32, '#475569');
      grad.addColorStop(0.50, '#1e293b');
      grad.addColorStop(0.65, '#0f172a');
      grad.addColorStop(1.0, '#0f172a');
    } else if (lightingMode === 'studio') {
      grad.addColorStop(0.0, '#f8fafc');
      grad.addColorStop(0.35, '#475569');
      grad.addColorStop(0.55, '#1e293b');
      grad.addColorStop(1.0, '#020617');
    } else {
      grad.addColorStop(0.0, '#1e3a8a');
      grad.addColorStop(0.45, '#0f172a');
      grad.addColorStop(1.0, '#020617');
    }
    dctx.fillStyle = grad;
    dctx.fillRect(0, 0, 512, 256);
    const domeTex = new THREE.CanvasTexture(domeCanvas);
    domeTex.encoding = THREE.sRGBEncoding;
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(40, 32, 16),
      new THREE.MeshBasicMaterial({ map: domeTex, side: THREE.BackSide })
    );
    envScene.add(dome);

    // Bright softbox reflection panels (gives aluminum & stainless steel crisp specular bands)
    const addPanel = (color, intensity, w, h, pos, lookAt = [0, 0, 0]) => {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(intensity), side: THREE.DoubleSide })
      );
      m.position.set(...pos);
      m.lookAt(...lookAt);
      envScene.add(m);
    };

    if (lightingMode === 'daylight') {
      addPanel(0xfffbeb, 2.2, 10, 8, [10, 14, 12]);   // Warm sun softbox
      addPanel(0xe0f2fe, 1.1, 14, 6, [-12, 11, 4]);    // Cool sky bounce
      addPanel(0xffffff, 1.0, 12, 3, [0, 15, -10]);    // Overhead hood opening reflection
      addPanel(0xfef3c7, 0.4, 10, 5, [8, -4, 10]);     // Warm pavement bounce
    } else if (lightingMode === 'studio') {
      addPanel(0xffffff, 4.5, 16, 4, [0, 14, 4]);      // Top studio strip
      addPanel(0xbae6fd, 3.0, 10, 8, [-14, 6, 8]);     // Left cool rim
      addPanel(0xfde68a, 2.5, 10, 8, [14, 6, -6]);     // Right warm rim
    } else {
      addPanel(0x38bdf8, 3.8, 12, 4, [4, 12, 8]);      // LED worklight
      addPanel(0xf59e0b, 2.2, 8, 5, [-10, 5, -8]);     // Warm shop lamp
    }

    const rt = pmrem.fromScene(envScene, 0.03);
    pmrem.dispose();
    return rt.texture;
  }

  // 2) Sand-cast / Die-cast Aluminum Micro-grain Bump & Roughness
  function buildCastAluminumMaps() {
    const c = makeCanvas(256, 256);
    const ctx = c.getContext('2d');
    const img = ctx.createImageData(256, 256);
    const rand = seededRand(101);
    for (let i = 0; i < img.data.length; i += 4) {
      const n = 115 + Math.floor((rand() - 0.5) * 46);
      img.data[i] = img.data[i + 1] = img.data[i + 2] = n;
      img.data[i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    // Subtle cast blotches
    for (let k = 0; k < 140; k++) {
      ctx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.06)' : 'rgba(40,48,60,0.06)';
      ctx.beginPath();
      ctx.arc(rand() * 256, rand() * 256, 3 + rand() * 14, 0, Math.PI * 2);
      ctx.fill();
    }
    return {
      bump: canvasTex(c, 3, 3, false),
      rough: canvasTex(c, 3, 3, false)
    };
  }

  // 3) Embossed Valve Cover Casting "22410 2B610"
  function buildValveCoverCastLabel() {
    const c = makeCanvas(512, 128);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#c8cfd8';
    ctx.fillRect(0, 0, 512, 128);
    const rand = seededRand(224);
    for (let i = 0; i < 2400; i++) {
      ctx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.09)' : 'rgba(50,55,65,0.08)';
      ctx.fillRect(rand() * 512, rand() * 128, 2, 2);
    }
    ctx.font = 'bold 52px "Helvetica Neue", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    // Emboss shadow + highlight
    ctx.fillStyle = 'rgba(30,41,59,0.55)';
    ctx.fillText('22410   2B610', 258, 67);
    ctx.fillStyle = '#e8eef5';
    ctx.fillText('22410   2B610', 256, 64);

    // Matching bump map
    const b = makeCanvas(512, 128);
    const bctx = b.getContext('2d');
    bctx.fillStyle = '#787878';
    bctx.fillRect(0, 0, 512, 128);
    bctx.font = 'bold 52px "Helvetica Neue", Arial, sans-serif';
    bctx.textAlign = 'center';
    bctx.textBaseline = 'middle';
    bctx.fillStyle = '#ffffff';
    bctx.fillText('22410   2B610', 256, 64);

    return {
      map: canvasTex(c, 1, 1, true),
      bump: canvasTex(b, 1, 1, false)
    };
  }

  // 4) Pebbled Glass-Filled Black Nylon (PA66-GF30 Intake Manifold)
  function buildNylonGrainBump() {
    const c = makeCanvas(256, 256);
    const ctx = c.getContext('2d');
    const img = ctx.createImageData(256, 256);
    const rand = seededRand(303);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = 100 + Math.floor(rand() * 55);
      img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
      img.data[i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    return canvasTex(c, 5, 5, false);
  }

  // 5) Woven-Braid EPDM Rubber Radiator Hose with White Stencil Text
  function buildRadiatorHoseMaps() {
    const c = makeCanvas(512, 256);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#181c22';
    ctx.fillRect(0, 0, 512, 256);

    // Subtle diagonal woven fabric impression
    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    ctx.lineWidth = 2;
    for (let x = -256; x < 768; x += 10) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + 256, 256); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x + 256, 0); ctx.lineTo(x, 256); ctx.stroke();
    }
    // White OEM stencil print seen in Photo 2
    ctx.fillStyle = 'rgba(226, 232, 240, 0.72)';
    ctx.font = 'bold 18px monospace';
    ctx.fillText('R438A  T88801  PH >EPDM<  515686', 42, 134);

    const b = makeCanvas(256, 256);
    const bctx = b.getContext('2d');
    bctx.fillStyle = '#808080';
    bctx.fillRect(0, 0, 256, 256);
    bctx.strokeStyle = '#b0b0b0';
    bctx.lineWidth = 2;
    for (let x = -256; x < 512; x += 8) {
      bctx.beginPath(); bctx.moveTo(x, 0); bctx.lineTo(x + 256, 256); bctx.stroke();
      bctx.beginPath(); bctx.moveTo(x + 256, 0); bctx.lineTo(x, 256); bctx.stroke();
    }
    return { map: canvasTex(c, 1, 1, true), bump: canvasTex(b, 4, 2, false) };
  }

  // 6) Corrugated Split-Loom Wiring Conduit Bump
  function buildCorrugatedBump() {
    const c = makeCanvas(64, 256);
    const ctx = c.getContext('2d');
    for (let y = 0; y < 256; y++) {
      const v = Math.floor(128 + 115 * Math.sin((y / 256) * Math.PI * 2 * 24));
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect(0, y, 64, 1);
    }
    return canvasTex(c, 1, 6, false);
  }

  // 7) Exact Radiator Pressure Cap Warning Sticker (from Photo 2 & 3)
  function buildRadiatorCapMap() {
    const c = makeCanvas(256, 256);
    const ctx = c.getContext('2d');
    // Metallic silver ring
    ctx.fillStyle = '#d1d5db';
    ctx.fillRect(0, 0, 256, 256);
    // White inner sticker disc
    ctx.beginPath(); ctx.arc(128, 128, 102, 0, Math.PI * 2);
    ctx.fillStyle = '#f8fafc'; ctx.fill();
    ctx.lineWidth = 4; ctx.strokeStyle = '#64748b'; ctx.stroke();

    // Bottom half bright safety orange
    ctx.save();
    ctx.beginPath(); ctx.arc(128, 128, 98, 0.08 * Math.PI, 0.92 * Math.PI);
    ctx.closePath();
    ctx.fillStyle = '#f97316';
    ctx.fill();
    ctx.restore();

    // Top steam / radiator cap icon
    ctx.strokeStyle = '#111827'; ctx.lineWidth = 4;
    ctx.strokeRect(86, 56, 84, 34);
    ctx.beginPath();
    for (let i = 0; i < 4; i++) {
      ctx.moveTo(100 + i * 18, 86); ctx.lineTo(100 + i * 18, 66);
    }
    ctx.stroke();

    // Red X warning below
    ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(110, 102); ctx.lineTo(146, 128); ctx.moveTo(146, 102); ctx.lineTo(110, 128); ctx.stroke();

    // Orange band warning triangle + book icon + 1.1 bar
    ctx.fillStyle = '#111827';
    ctx.font = 'bold 24px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('▲  1.1  ⚠', 128, 178);
    ctx.font = 'bold 13px sans-serif';
    ctx.fillText('NEVER OPEN HOT', 128, 204);

    return canvasTex(c, 1, 1, true);
  }

  // 8) Neon-Green ABS/ESC HECU Label "MD ESC(LHD) S40" (from Photo 1 & 3)
  function buildEscStickerMap() {
    const c = makeCanvas(512, 256);
    const ctx = c.getContext('2d');
    // Brushed aluminum cylinder base
    ctx.fillStyle = '#9ca3af';
    ctx.fillRect(0, 0, 512, 256);
    for (let y = 0; y < 256; y += 2) {
      ctx.fillStyle = y % 4 === 0 ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)';
      ctx.fillRect(0, y, 512, 1);
    }
    // Bright neon-green sticker patch
    ctx.fillStyle = '#65c43a';
    ctx.fillRect(150, 32, 210, 192);
    ctx.strokeStyle = '#3f6212'; ctx.lineWidth = 3;
    ctx.strokeRect(150, 32, 210, 192);

    ctx.fillStyle = '#111827';
    ctx.textAlign = 'center';
    ctx.font = 'bold 20px monospace';
    ctx.fillText('MD ESC(LHD)', 255, 68);
    ctx.font = 'bold 64px "Helvetica Neue", Arial, sans-serif';
    ctx.fillText('S40', 255, 134);
    ctx.font = 'bold 17px monospace';
    ctx.fillText('SW Ver V2.1.3', 255, 172);
    // Mini barcode
    for (let x = 180; x < 330; x += 5) {
      if ((x * 7) % 11 > 3) ctx.fillRect(x, 186, 3, 24);
    }
    return canvasTex(c, 1, 1, true);
  }

  // 9) Blue Washer Cap ("WASHER ONLY" + Wiper Icon)
  function buildWasherCapMap() {
    const c = makeCanvas(256, 256);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#2563eb';
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = '#93c5fd'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(128, 128, 108, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#dbeafe';
    ctx.font = 'bold 24px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('WASHER', 128, 92);
    ctx.fillText('ONLY', 128, 120);
    // Windshield wiper spray arc
    ctx.strokeStyle = '#dbeafe'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(128, 195, 58, 1.22 * Math.PI, 1.78 * Math.PI); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(128, 195); ctx.lineTo(155, 146); ctx.stroke();
    return canvasTex(c, 1, 1, true);
  }

  // 10) Embossed Black Cap Generator (COOLANT / OIL / HYUNDAI-KIA / +)
  function buildEmbossedCap(bgHex, fgHex, line1, line2 = '', circleRing = true) {
    const c = makeCanvas(256, 256);
    const ctx = c.getContext('2d');
    ctx.fillStyle = bgHex;
    ctx.fillRect(0, 0, 256, 256);
    if (circleRing) {
      ctx.strokeStyle = fgHex; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(128, 128, 106, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.fillStyle = fgHex;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = 'bold 34px sans-serif';
    ctx.fillText(line1, 128, line2 ? 108 : 128);
    if (line2) {
      ctx.font = 'bold 24px sans-serif';
      ctx.fillText(line2, 128, 148);
    }
    return canvasTex(c, 1, 1, true);
  }

  // 11) Battery Positive (+) Cover Red Embossed Symbol (from Photo 2)
  function buildBatteryPlusMap() {
    const c = makeCanvas(256, 256);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#1c2026';
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 10;
    ctx.beginPath(); ctx.arc(128, 128, 66, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(118, 78, 20, 100);
    ctx.fillRect(78, 118, 100, 20);
    return canvasTex(c, 1, 1, true);
  }

  // 12) Perforated Cowl Grille Texture (from Top of Photo 1 & 2)
  function buildCowlGrilleMap() {
    const c = makeCanvas(512, 128);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#191d24';
    ctx.fillRect(0, 0, 512, 128);
    ctx.fillStyle = '#05070a';
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 26; col++) {
        ctx.beginPath();
        ctx.ellipse(16 + col * 19, 26 + row * 24, 5.5, 7.5, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    return canvasTex(c, 3, 1, true);
  }

  // 13) Radiator Aluminum Fin Core Texture
  function buildRadiatorFinsMap() {
    const c = makeCanvas(256, 256);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#1e242d';
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 6) {
      ctx.fillStyle = '#475569';
      ctx.fillRect(0, y, 256, 2);
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, y + 3, 256, 2);
    }
    for (let x = 0; x < 256; x += 24) {
      ctx.fillStyle = 'rgba(148,163,184,0.22)';
      ctx.fillRect(x, 0, 3, 256);
    }
    return canvasTex(c, 6, 3, true);
  }

  // 14) Front Core Support Fan Warning Decal (from bottom-right of Photo 1)
  function buildFanWarningDecal() {
    const c = makeCanvas(256, 96);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, 256, 96);
    ctx.fillStyle = '#f97316';
    ctx.fillRect(8, 8, 72, 80);
    ctx.fillStyle = '#111827';
    ctx.font = 'bold 42px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('⚠', 44, 62);
    // Red circle slash (do not touch fan)
    ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.arc(130, 48, 30, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(108, 26); ctx.lineTo(152, 70); ctx.stroke();
    // Fan icon
    ctx.fillStyle = '#334155';
    ctx.font = 'bold 38px sans-serif';
    ctx.fillText('❋', 210, 62);
    return canvasTex(c, 1, 1, true);
  }

  // 15) White Wiring Harness Barcode Tag (seen prominently in Photo 1 & 3)
  function buildHarnessTagMap() {
    const c = makeCanvas(128, 128);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#f1f5f9';
    ctx.fillRect(0, 0, 128, 128);
    ctx.fillStyle = '#1e293b';
    ctx.font = 'bold 13px monospace';
    ctx.fillText('39610-2B600', 10, 28);
    ctx.fillText('G4FD HYUNDAI', 10, 46);
    for (let x = 12; x < 114; x += 4) {
      if ((x * 5) % 9 > 2) ctx.fillRect(x, 60, 2, 52);
    }
    return canvasTex(c, 1, 1, true);
  }

  return {
    buildStudioEnvironment,
    buildCastAluminumMaps,
    buildValveCoverCastLabel,
    buildNylonGrainBump,
    buildRadiatorHoseMaps,
    buildCorrugatedBump,
    buildRadiatorCapMap,
    buildEscStickerMap,
    buildWasherCapMap,
    buildEmbossedCap,
    buildBatteryPlusMap,
    buildCowlGrilleMap,
    buildRadiatorFinsMap,
    buildFanWarningDecal,
    buildHarnessTagMap
  };
})();
