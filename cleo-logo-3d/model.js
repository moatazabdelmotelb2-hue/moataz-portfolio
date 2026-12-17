(function () {
  window.CleoModels = window.CleoModels || {};
  const CLEO_CONTOURS = {"whiteShapes":[{"outer":[[-0.6597,1.7725],[-0.4132,1.7760],[-0.3958,1.7517],[-0.4028,1.7308],[-0.4028,0.4044],[-0.3958,0.3767],[-0.4132,0.3524],[-0.6563,0.3524],[-0.6736,0.3697],[-0.6736,1.7586]],"holes":[]},{"outer":[[-1.4861,1.7100],[-1.2882,1.7135],[-1.2813,1.7065],[-1.2326,1.7065],[-1.0868,1.6649],[-0.9618,1.5954],[-0.8542,1.4947],[-0.8542,1.4808],[-1.0174,1.3246],[-1.0313,1.3246],[-1.1076,1.3940],[-1.1771,1.4357],[-1.2535,1.4635],[-1.2813,1.4635],[-1.3229,1.4774],[-1.4340,1.4774],[-1.4410,1.4704],[-1.5313,1.4565],[-1.6215,1.4149],[-1.6701,1.3801],[-1.7569,1.2864],[-1.8056,1.1961],[-1.8056,1.1753],[-1.8194,1.1475],[-1.8264,1.0642],[-1.8333,1.0572],[-1.8333,0.9878],[-1.8264,0.9808],[-1.8194,0.8975],[-1.8056,0.8697],[-1.8056,0.8489],[-1.7569,0.7586],[-1.7222,0.7169],[-1.6285,0.6371],[-1.5243,0.5885],[-1.4965,0.5885],[-1.4618,0.5746],[-1.3854,0.5746],[-1.3785,0.5676],[-1.3646,0.5746],[-1.3021,0.5746],[-1.2951,0.5815],[-1.2396,0.5885],[-1.1701,0.6163],[-1.0938,0.6649],[-1.0243,0.7274],[-0.8542,0.5711],[-0.8542,0.5503],[-0.9132,0.4913],[-0.9896,0.4357],[-1.0799,0.3871],[-1.2118,0.3454],[-1.3090,0.3385],[-1.3160,0.3315],[-1.5313,0.3385],[-1.6424,0.3663],[-1.7813,0.4288],[-1.8715,0.4913],[-1.9722,0.5919],[-2.0486,0.7100],[-2.0556,0.7447],[-2.0972,0.8419],[-2.0972,0.8767],[-2.1111,0.9114],[-2.1111,1.1336],[-2.0972,1.1753],[-2.0972,1.2100],[-2.0694,1.2656],[-2.0694,1.2864],[-2.0000,1.4183],[-1.9063,1.5260],[-1.7743,1.6232],[-1.6285,1.6857],[-1.5451,1.7065]],"holes":[]},{"outer":[[0.2708,1.3906],[0.4132,1.3940],[0.4201,1.3871],[0.4549,1.3871],[0.4618,1.3801],[0.5174,1.3732],[0.5382,1.3593],[0.5590,1.3593],[0.6285,1.3246],[0.6979,1.2760],[0.7569,1.2169],[0.8056,1.1475],[0.8542,1.0433],[0.8611,0.9878],[0.8681,0.9808],[0.8681,0.9253],[0.8750,0.9183],[0.8750,0.8072],[0.8507,0.7829],[0.1146,0.7829],[0.1076,0.7899],[0.0833,0.7794],[0.0833,0.7447],[0.1389,0.6544],[0.2257,0.5885],[0.2882,0.5676],[0.3160,0.5676],[0.3229,0.5607],[0.4549,0.5607],[0.4618,0.5676],[0.4965,0.5676],[0.5590,0.5885],[0.6493,0.6579],[0.6632,0.6579],[0.7708,0.5364],[0.7917,0.5225],[0.7986,0.5017],[0.7882,0.4843],[0.7118,0.4218],[0.6771,0.4010],[0.6632,0.4010],[0.6493,0.3871],[0.6146,0.3801],[0.5729,0.3593],[0.5451,0.3593],[0.5104,0.3454],[0.4688,0.3454],[0.4618,0.3385],[0.3021,0.3385],[0.2951,0.3454],[0.2535,0.3454],[0.2188,0.3593],[0.1910,0.3593],[0.1493,0.3801],[0.1285,0.3801],[0.0451,0.4218],[-0.0556,0.5017],[-0.0972,0.5503],[-0.1458,0.6267],[-0.1667,0.6822],[-0.1667,0.7031],[-0.1875,0.7378],[-0.1944,0.8419],[-0.2014,0.8489],[-0.1875,0.9947],[-0.1667,1.0364],[-0.1458,1.1128],[-0.1250,1.1336],[-0.0972,1.1892],[-0.0104,1.2760],[0.0590,1.3246],[0.1701,1.3732]],"holes":[[[0.3021,1.1857],[0.2118,1.1579],[0.1319,1.0919],[0.0903,1.0294],[0.0764,0.9808],[0.0764,0.9669],[0.0868,0.9565],[0.1007,0.9496],[0.5938,0.9496],[0.6181,0.9669],[0.5764,1.0711],[0.5104,1.1371],[0.4479,1.1718],[0.3924,1.1857]]]},{"outer":[[1.3681,1.3628],[1.3785,1.3663],[1.3889,1.3558],[1.3889,1.1128],[1.3333,1.0225],[1.2847,0.9183],[1.2847,0.8003],[1.3333,0.7031],[1.3854,0.6510],[1.4549,0.6093],[1.5451,0.5885],[1.6563,0.6093],[1.7326,0.6579],[1.7639,0.6892],[1.8056,0.7517],[1.8056,0.7725],[1.8194,0.7933],[1.8194,0.8211],[1.8264,0.8281],[1.8264,0.8906],[1.7847,1.0086],[1.7222,1.1058],[1.7222,1.3558],[1.7326,1.3663],[1.8368,1.3246],[1.9271,1.2621],[1.9931,1.1961],[2.0347,1.1406],[2.0764,1.0642],[2.0764,1.0433],[2.0972,1.0017],[2.0972,0.9531],[2.1111,0.9183],[2.1111,0.8142],[2.0972,0.7794],[2.0972,0.7308],[2.0833,0.7100],[2.0764,0.6683],[2.0139,0.5642],[1.9271,0.4704],[1.8715,0.4288],[1.7813,0.3801],[1.6146,0.3385],[1.4410,0.3454],[1.3299,0.3801],[1.2188,0.4426],[1.1111,0.5433],[1.0625,0.6128],[1.0208,0.6961],[1.0139,0.7517],[1.0000,0.7794],[0.9931,0.8767],[1.0000,0.8836],[1.0000,0.9461],[1.0139,0.9808],[1.0208,1.0364],[1.0625,1.1197],[1.1042,1.1822],[1.1910,1.2690],[1.2813,1.3315]],"holes":[]}],"orangeShapes":[{"outer":[[1.5347,1.1544],[1.5660,1.1579],[1.5833,1.1406],[1.6597,1.0364],[1.7431,0.8767],[1.7431,0.8003],[1.7222,0.7517],[1.6424,0.6718],[1.6215,0.6718],[1.6007,0.6579],[1.5104,0.6579],[1.4688,0.6718],[1.4167,0.7100],[1.3681,0.7864],[1.3681,0.8836],[1.3889,0.9114],[1.4167,0.9878]]}]};
  const PUMPING_SYSTEMS_URL = "data:image/png;base64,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";

  window.CleoModels.createLogoSculpture = function (THREE, opts) {
    opts = opts || {};
    const isVenue = opts.lightBudget === 'venue';
    const sculptureRoot = new THREE.Group();

    function createPaintedWoodTexture(baseHex, grainAlpha) {
      const size = 512;
      const c = document.createElement('canvas');
      c.width = c.height = size;
      const ctx = c.getContext('2d');
      ctx.fillStyle = baseHex;
      ctx.fillRect(0, 0, size, size);
      for (let y = 0; y < size; y += 2) {
        ctx.fillStyle = y % 4 === 0 ? 'rgba(255,255,255,' + grainAlpha + ')' : 'rgba(0,0,0,' + (grainAlpha * 0.85) + ')';
        ctx.fillRect(0, y, size, 1);
      }
      const img = ctx.getImageData(0, 0, size, size);
      for (let i = 0; i < img.data.length; i += 4) {
        const n = (Math.random() - 0.5) * 4;
        img.data[i] = Math.max(0, Math.min(255, img.data[i] + n));
        img.data[i + 1] = Math.max(0, Math.min(255, img.data[i + 1] + n));
        img.data[i + 2] = Math.max(0, Math.min(255, img.data[i + 2] + n));
      }
      ctx.putImageData(img, 0, 0);
      const tex = new THREE.CanvasTexture(c);
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(2, 2);
      tex.anisotropy = 8;
      tex.encoding = THREE.sRGBEncoding;
      return tex;
    }

    function createRoundedRectShape(w, d, r) {
      const hw = w / 2, hd = d / 2;
      const s = new THREE.Shape();
      s.moveTo(-hw + r, -hd);
      s.lineTo(hw - r, -hd);
      s.quadraticCurveTo(hw, -hd, hw, -hd + r);
      s.lineTo(hw, hd - r);
      s.quadraticCurveTo(hw, hd, hw - r, hd);
      s.lineTo(-hw + r, hd);
      s.quadraticCurveTo(-hw, hd, -hw, hd - r);
      s.lineTo(-hw, -hd + r);
      s.quadraticCurveTo(-hw, -hd, -hw + r, -hd);
      s.closePath();
      return s;
    }

    const plinthGroup = new THREE.Group();
    sculptureRoot.add(plinthGroup);

    const toeKickMat = new THREE.MeshStandardMaterial({ color: 0x060d20, roughness: 0.55, metalness: 0.0 });
    const toeKick = new THREE.Mesh(new THREE.BoxGeometry(4.56, 0.05, 0.78), toeKickMat);
    toeKick.position.set(0, 0.025, 0);
    toeKick.castShadow = true;
    toeKick.receiveShadow = true;
    plinthGroup.add(toeKick);

    const plinthShape = createRoundedRectShape(4.80, 0.92, 0.06);
    const plinthGeo = new THREE.ExtrudeGeometry(plinthShape, {
      depth: 0.29, bevelEnabled: true, bevelThickness: 0.006, bevelSize: 0.006, bevelSegments: 2, curveSegments: 16
    });
    plinthGeo.rotateX(-Math.PI / 2);

    const navyWoodMat = new THREE.MeshStandardMaterial({
      map: createPaintedWoodTexture('#0a1b47', 0.015), roughness: 0.46, metalness: 0.0
    });
    const plinthDeck = new THREE.Mesh(plinthGeo, navyWoodMat);
    plinthDeck.position.y = 0.05;
    plinthDeck.castShadow = true;
    plinthDeck.receiveShadow = true;
    plinthGroup.add(plinthDeck);

    const ledStripMat = new THREE.MeshBasicMaterial({ color: 0x2b8cff });
    const ledRailOuter = createRoundedRectShape(4.64, 0.82, 0.04);
    const ledRailInner = createRoundedRectShape(4.56, 0.74, 0.03);
    ledRailOuter.holes.push(ledRailInner);
    const ledRailGeo = new THREE.ExtrudeGeometry(ledRailOuter, { depth: 0.008, bevelEnabled: false });
    ledRailGeo.rotateX(-Math.PI / 2);
    const ledRail = new THREE.Mesh(ledRailGeo, ledStripMat);
    ledRail.position.y = 0.044;
    plinthGroup.add(ledRail);

    const ledLights = [];
    const ledCoords = isVenue
      ? [[-1.3, 0.05, 0.46], [1.3, 0.05, 0.46]]
      : [[-1.8, 0.05, 0.46], [0.0, 0.05, 0.46], [1.8, 0.05, 0.46], [0.0, 0.05, -0.46]];
    ledCoords.forEach(([lx, ly, lz]) => {
      const pl = new THREE.PointLight(0x1e6fff, isVenue ? 0.75 : 0.55, 2.2, 2.0);
      pl.position.set(lx, ly, lz);
      plinthGroup.add(pl);
      ledLights.push(pl);
    });

    const texLoader = new THREE.TextureLoader();
    const pumpingTex = texLoader.load(PUMPING_SYSTEMS_URL);
    pumpingTex.encoding = THREE.sRGBEncoding;
    pumpingTex.anisotropy = 8;
    pumpingTex.minFilter = THREE.LinearMipmapLinearFilter;
    pumpingTex.magFilter = THREE.LinearFilter;

    const fasciaGroup = new THREE.Group();
    const fasciaGeo = new THREE.PlaneGeometry(1.48, 0.24);
    for (let i = 0; i < 5; i++) {
      const isFront = i === 4;
      const mat = isFront
        ? new THREE.MeshStandardMaterial({ map: pumpingTex, transparent: true, alphaTest: 0.05, roughness: 0.44, metalness: 0.0, color: 0xffffff, side: THREE.DoubleSide })
        : new THREE.MeshStandardMaterial({ map: pumpingTex, transparent: false, alphaTest: 0.48, roughness: 0.48, metalness: 0.0, color: 0xe6e3dc, side: THREE.DoubleSide });
      const p = new THREE.Mesh(fasciaGeo, mat);
      p.position.z = (i / 4) * 0.012;
      p.castShadow = isFront;
      fasciaGroup.add(p);
    }
    fasciaGroup.position.set(0.94, 0.195, 0.466);
    plinthGroup.add(fasciaGroup);

    const lettersGroup = new THREE.Group();
    sculptureRoot.add(lettersGroup);

    const woodWhiteTex = createPaintedWoodTexture('#f6f4ef', 0.012);
    const woodWhiteFaceMat = new THREE.MeshStandardMaterial({ map: woodWhiteTex, roughness: 0.44, metalness: 0.0 });
    const woodWhiteSideMat = new THREE.MeshStandardMaterial({ color: 0xece9e2, roughness: 0.48, metalness: 0.0 });
    const woodOrangeMat = new THREE.MeshStandardMaterial({ color: 0xf26f16, roughness: 0.36, metalness: 0.0 });

    function buildShapeFromContour(outerPts, holeLists) {
      const s = new THREE.Shape();
      s.moveTo(outerPts[0][0], outerPts[0][1]);
      for (let i = 1; i < outerPts.length; i++) s.lineTo(outerPts[i][0], outerPts[i][1]);
      s.closePath();
      if (holeLists && holeLists.length) {
        holeLists.forEach(holePts => {
          const h = new THREE.Path();
          h.moveTo(holePts[0][0], holePts[0][1]);
          for (let i = 1; i < holePts.length; i++) h.lineTo(holePts[i][0], holePts[i][1]);
          h.closePath();
          s.holes.push(h);
        });
      }
      return s;
    }

    function applyWorldPlanarUVs(geometry) {
      const pos = geometry.attributes.position, uv = geometry.attributes.uv;
      for (let i = 0; i < pos.count; i++) uv.setXY(i, pos.getX(i) * 0.45, pos.getY(i) * 0.45);
      uv.needsUpdate = true;
    }

    CLEO_CONTOURS.whiteShapes.forEach(item => {
      const geo = new THREE.ExtrudeGeometry(buildShapeFromContour(item.outer, item.holes), {
        depth: 0.30, bevelEnabled: true, bevelThickness: 0.006, bevelSize: 0.006, bevelSegments: 2
      });
      geo.translate(0, 0, -0.15);
      applyWorldPlanarUVs(geo);
      const mesh = new THREE.Mesh(geo, [woodWhiteFaceMat, woodWhiteSideMat]);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      lettersGroup.add(mesh);
    });

    CLEO_CONTOURS.orangeShapes.forEach(item => {
      const geo = new THREE.ExtrudeGeometry(buildShapeFromContour(item.outer, []), {
        depth: 0.24, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008, bevelSegments: 3
      });
      geo.translate(0, 0, -0.12);
      const mesh = new THREE.Mesh(geo, woodOrangeMat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      lettersGroup.add(mesh);
    });

    const clearAcrylicMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff, transparent: true, opacity: 0.20, roughness: 0.08, metalness: 0.0, depthWrite: false
    });
    const clearFin = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.14, 0.014), clearAcrylicMat);
    clearFin.position.set(1.556, 0.61, 0);
    lettersGroup.add(clearFin);

    return {
      root: sculptureRoot,
      wireframeMats: [navyWoodMat, woodWhiteFaceMat, woodWhiteSideMat, woodOrangeMat],
      setLedIntensity: function (v) {
        ledLights.forEach(l => { l.intensity = v; });
        ledStripMat.color.setHex(0x2b8cff).multiplyScalar(Math.max(0.15, v / 0.55));
      }
    };
  };
})();