const active3DScenes = {};

function destroy3DScene(containerId) {
  if (active3DScenes[containerId]) {
    cancelAnimationFrame(active3DScenes[containerId].raf);
    active3DScenes[containerId].renderer.dispose();
    delete active3DScenes[containerId];
  }
}

function mount3DExercise(containerId, type) {
  destroy3DScene(containerId);
  const container = document.getElementById(containerId);
  if (!container || typeof THREE === 'undefined') return;
  container.innerHTML = '';

  const width = container.clientWidth || 320;
  const height = 220;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x090e1a);
  scene.fog = new THREE.Fog(0x090e1a, 5, 14);

  const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
  camera.position.set(2.4, 1.65, 2.7);
  camera.lookAt(0, 0.85, 0);

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  container.appendChild(renderer.domElement);

  const hint = document.createElement('div');
  hint.textContent = '3D • Przesuń palcem, aby obrócić';
  hint.style.cssText = 'position:absolute;bottom:8px;right:10px;font-size:10px;color:#94a3b8;background:rgba(15,23,42,0.75);padding:3px 8px;border-radius:6px;pointer-events:none;font-weight:600;';
  container.style.position = 'relative';
  container.appendChild(hint);

  const hemi = new THREE.HemisphereLight(0xffffff, 0x1e293b, 0.75);
  scene.add(hemi);

  const dirLight = new THREE.DirectionalLight(0xffffff, 0.95);
  dirLight.position.set(3, 5, 4);
  dirLight.castShadow = true;
  scene.add(dirLight);

  const rimLight = new THREE.PointLight(0xf43f5e, 0.9, 8);
  rimLight.position.set(-2.5, 2, -2);
  scene.add(rimLight);

  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(12, 12),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.85 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  const grid = new THREE.GridHelper(8, 16, 0x334155, 0x1e293b);
  grid.position.y = 0.002;
  scene.add(grid);

  const matSkin = new THREE.MeshStandardMaterial({ color: 0xfecdd3, roughness: 0.45 });
  const matSuit = new THREE.MeshStandardMaterial({ color: 0xf43f5e, roughness: 0.4, metalness: 0.1 });
  const matLeggings = new THREE.MeshStandardMaterial({ color: 0xbe123c, roughness: 0.5 });
  const matHair = new THREE.MeshStandardMaterial({ color: 0x9f1239, roughness: 0.6 });
  const matMetal = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.25, metalness: 0.8 });
  const matDarkMetal = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5, metalness: 0.5 });
  const matPlate = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.35, metalness: 0.2 });

  function makeLimb(radiusTop, radiusBottom, length, mat) {
    const geo = new THREE.CylinderGeometry(radiusTop, radiusBottom, length, 16);
    geo.translate(0, -length / 2, 0);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = true;
    return mesh;
  }

  const rig = {
    root: new THREE.Group(),
    pelvis: new THREE.Group(),
    torsoPivot: new THREE.Group(),
    headGroup: new THREE.Group(),
    lHip: new THREE.Group(),
    lKnee: new THREE.Group(),
    rHip: new THREE.Group(),
    rKnee: new THREE.Group(),
    lShoulder: new THREE.Group(),
    lElbow: new THREE.Group(),
    rShoulder: new THREE.Group(),
    rElbow: new THREE.Group()
  };

  const pelvisMesh = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.14, 0.2), matLeggings);
  pelvisMesh.castShadow = true;
  rig.pelvis.add(pelvisMesh);

  const torsoMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.12, 0.46, 16), matSuit);
  torsoMesh.position.y = 0.25;
  torsoMesh.castShadow = true;
  rig.torsoPivot.add(torsoMesh);

  rig.headGroup.position.y = 0.56;
  const headMesh = new THREE.Mesh(new THREE.SphereGeometry(0.11, 20, 20), matSkin);
  headMesh.castShadow = true;
  rig.headGroup.add(headMesh);
  const ponyTail = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.22, 12), matHair);
  ponyTail.position.set(0, -0.02, -0.13);
  ponyTail.rotation.x = -0.5;
  rig.headGroup.add(ponyTail);
  rig.torsoPivot.add(rig.headGroup);

  rig.lHip.position.set(-0.1, -0.05, 0);
  const lThigh = makeLimb(0.075, 0.06, 0.42, matLeggings);
  rig.lKnee.position.y = -0.42;
  const lShin = makeLimb(0.058, 0.042, 0.42, matLeggings);
  rig.lKnee.add(lShin);
  rig.lHip.add(lThigh, rig.lKnee);

  rig.rHip.position.set(0.1, -0.05, 0);
  const rThigh = makeLimb(0.075, 0.06, 0.42, matLeggings);
  rig.rKnee.position.y = -0.42;
  const rShin = makeLimb(0.058, 0.042, 0.42, matLeggings);
  rig.rKnee.add(rShin);
  rig.rHip.add(rThigh, rig.rKnee);

  rig.lShoulder.position.set(-0.19, 0.44, 0);
  const lUpperArm = makeLimb(0.045, 0.038, 0.28, matSkin);
  rig.lElbow.position.y = -0.28;
  const lForearm = makeLimb(0.036, 0.03, 0.26, matSkin);
  rig.lElbow.add(lForearm);
  rig.lShoulder.add(lUpperArm, rig.lElbow);

  rig.rShoulder.position.set(0.19, 0.44, 0);
  const rUpperArm = makeLimb(0.045, 0.038, 0.28, matSkin);
  rig.rElbow.position.y = -0.28;
  const rForearm = makeLimb(0.036, 0.03, 0.26, matSkin);
  rig.rElbow.add(rForearm);
  rig.rShoulder.add(rUpperArm, rig.rElbow);

  rig.torsoPivot.add(rig.lShoulder, rig.rShoulder);
  rig.pelvis.add(rig.torsoPivot, rig.lHip, rig.rHip);
  rig.root.add(rig.pelvis);
  scene.add(rig.root);

  const propGroup = new THREE.Group();
  scene.add(propGroup);

  function createBarbell() {
    const g = new THREE.Group();
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.5, 12), matMetal);
    bar.rotation.z = Math.PI / 2;
    const p1 = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.21, 0.05, 24), matPlate);
    p1.rotation.z = Math.PI / 2;
    p1.position.x = -0.58;
    const p2 = p1.clone();
    p2.position.x = 0.58;
    g.add(bar, p1, p2);
    return g;
  }

  function createDumbbell() {
    const g = new THREE.Group();
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.22, 10), matMetal);
    handle.rotation.z = Math.PI / 2;
    const w1 = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.04, 16), matPlate);
    w1.rotation.z = Math.PI / 2;
    w1.position.x = -0.09;
    const w2 = w1.clone();
    w2.position.x = 0.09;
    g.add(handle, w1, w2);
    return g;
  }

  let animatedProp = null;
  let animatedWheel = null;

  if (type === 'hip') {
    const bench = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.42, 0.45), matDarkMetal);
    bench.position.set(0, 0.21, -0.45);
    const pad = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.06, 0.47), matPlate);
    pad.position.set(0, 0.43, -0.45);
    propGroup.add(bench, pad);
    animatedProp = createBarbell();
    propGroup.add(animatedProp);
  } else if (type === 'rower') {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.08, 1.8), matMetal);
    rail.position.set(0, 0.25, 0);
    const legF = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.25, 0.08), matDarkMetal);
    legF.position.set(0, 0.125, 0.75);
    const legB = legF.clone();
    legB.position.z = -0.75;
    animatedWheel = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.12, 24), matPlate);
    animatedWheel.rotation.z = Math.PI / 2;
    animatedWheel.position.set(0, 0.42, 0.78);
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.06, 0.24), matPlate);
    seat.position.set(0, 0.31, 0);
    animatedProp = seat;
    propGroup.add(rail, legF, legB, animatedWheel, seat);
  } else if (type === 'bike') {
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.06, 1.2), matDarkMetal);
    base.position.set(0, 0.03, 0);
    const postSeat = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.72, 0.08), matMetal);
    postSeat.position.set(0, 0.38, -0.25);
    const saddle = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.06, 0.26), matPlate);
    saddle.position.set(0, 0.76, -0.25);
    const postHandle = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.85, 0.08), matMetal);
    postHandle.position.set(0, 0.44, 0.35);
    const handleBar = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.05, 0.05), matPlate);
    handleBar.position.set(0, 0.88, 0.35);
    animatedWheel = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.08, 24), matPlate);
    animatedWheel.rotation.z = Math.PI / 2;
    animatedWheel.position.set(0, 0.32, 0.35);
    propGroup.add(base, postSeat, saddle, postHandle, handleBar, animatedWheel);
  } else if (type === 'rdl') {
    animatedProp = createBarbell();
    propGroup.add(animatedProp);
  } else if (type === 'squat') {
    const kettle = new THREE.Mesh(new THREE.SphereGeometry(0.13, 18, 18), matPlate);
    animatedProp = kettle;
    propGroup.add(kettle);
  } else if (type === 'step') {
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.36, 0.55), matDarkMetal);
    box.position.set(0, 0.18, 0.38);
    const top = new THREE.Mesh(new THREE.BoxGeometry(0.67, 0.04, 0.57), matPlate);
    top.position.set(0, 0.37, 0.38);
    propGroup.add(box, top);
  } else if (type === 'cable') {
    const tower = new THREE.Mesh(new THREE.BoxGeometry(0.22, 1.85, 0.22), matDarkMetal);
    tower.position.set(0, 0.92, 0.85);
    const stack = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.55, 0.18), matPlate);
    stack.position.set(0, 0.55, 0.85);
    animatedProp = stack;
    propGroup.add(tower, stack);
  } else if (type === 'press') {
    const bench = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.42, 0.5), matDarkMetal);
    bench.position.set(0, 0.21, 0);
    const backRest = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.65, 0.08), matPlate);
    backRest.position.set(0, 0.68, -0.22);
    const dbL = createDumbbell();
    const dbR = createDumbbell();
    rig.lElbow.add(dbL);
    dbL.position.set(0, -0.26, 0);
    rig.rElbow.add(dbR);
    dbR.position.set(0, -0.26, 0);
    propGroup.add(bench, backRest);
  } else {
    const mat = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.03, 1.7), matPlate);
    mat.position.set(0, 0.015, 0);
    propGroup.add(mat);
  }

  let azimuth = 0.72;
  let elevation = 0.42;
  let isDragging = false;
  let prevX = 0;

  function updateCamera() {
    const radius = 3.35;
    camera.position.x = radius * Math.sin(azimuth) * Math.cos(elevation);
    camera.position.y = 0.85 + radius * Math.sin(elevation);
    camera.position.z = radius * Math.cos(azimuth) * Math.cos(elevation);
    camera.lookAt(0, 0.72, 0);
  }
  updateCamera();

  const dom = renderer.domElement;
  dom.addEventListener('pointerdown', (e) => { isDragging = true; prevX = e.clientX; });
  dom.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    azimuth -= (e.clientX - prevX) * 0.012;
    prevX = e.clientX;
    updateCamera();
  });
  window.addEventListener('pointerup', () => { isDragging = false; });

  const clock = new THREE.Clock();

  function animate() {
    const t = clock.getElapsedTime();
    const wave = (Math.sin(t * 2.6) + 1) / 2;

    if (type === 'hip') {
      const hipY = 0.16 + wave * 0.30;
      rig.pelvis.position.set(0, hipY, 0.05);
      rig.torsoPivot.rotation.x = -1.52 + wave * 0.42;
      rig.lHip.rotation.x = -0.15 - wave * 1.35;
      rig.rHip.rotation.x = -0.15 - wave * 1.35;
      rig.lKnee.rotation.x = 1.55;
      rig.rKnee.rotation.x = 1.55;
      rig.lShoulder.rotation.x = -0.5;
      rig.rShoulder.rotation.x = -0.5;
      if (animatedProp) animatedProp.position.set(0, hipY + 0.11, 0.08);

    } else if (type === 'squat') {
      const drop = wave * 0.36;
      rig.pelvis.position.set(0, 0.86 - drop, -wave * 0.12);
      rig.torsoPivot.rotation.x = wave * 0.35;
      rig.lHip.rotation.x = -wave * 1.25;
      rig.lHip.rotation.z = -0.32;
      rig.lKnee.rotation.x = wave * 1.35;
      rig.rHip.rotation.x = -wave * 1.25;
      rig.rHip.rotation.z = 0.32;
      rig.rKnee.rotation.x = wave * 1.35;
      rig.lShoulder.rotation.x = -0.25;
      rig.rShoulder.rotation.x = -0.25;
      if (animatedProp) animatedProp.position.set(0, 0.42 - drop * 0.6, 0.14);

    } else if (type === 'rdl') {
      rig.pelvis.position.set(0, 0.88 - wave * 0.06, -wave * 0.14);
      rig.torsoPivot.rotation.x = wave * 1.28;
      rig.lHip.rotation.x = -wave * 0.25;
      rig.rHip.rotation.x = -wave * 0.25;
      rig.lKnee.rotation.x = wave * 0.28;
      rig.rKnee.rotation.x = wave * 0.28;
      rig.lShoulder.rotation.x = -wave * 1.25;
      rig.rShoulder.rotation.x = -wave * 1.25;
      if (animatedProp) animatedProp.position.set(0, 0.78 - wave * 0.42, 0.16);

    } else if (type === 'rower') {
      const slide = -0.25 + wave * 0.48;
      rig.pelvis.position.set(0, 0.38, slide);
      if (animatedProp) animatedProp.position.z = slide;
      rig.torsoPivot.rotation.x = 0.25 - wave * 0.55;
      rig.lHip.rotation.x = -1.45 + wave * 0.9;
      rig.rHip.rotation.x = -1.45 + wave * 0.9;
      rig.lKnee.rotation.x = 1.65 - wave * 1.1;
      rig.rKnee.rotation.x = 1.65 - wave * 1.1;
      rig.lShoulder.rotation.x = -1.1 + wave * 0.9;
      rig.rShoulder.rotation.x = -1.1 + wave * 0.9;
      rig.lElbow.rotation.x = -wave * 1.3;
      rig.rElbow.rotation.x = -wave * 1.3;
      if (animatedWheel) animatedWheel.rotation.x += 0.18;

    } else if (type === 'bike') {
      rig.pelvis.position.set(0, 0.84, -0.25);
      rig.torsoPivot.rotation.x = 0.42;
      rig.lShoulder.rotation.x = -0.95;
      rig.rShoulder.rotation.x = -0.95;
      const p1 = Math.sin(t * 5);
      const p2 = Math.sin(t * 5 + Math.PI);
      rig.lHip.rotation.x = -0.85 + p1 * 0.38;
      rig.lKnee.rotation.x = 1.1 - p1 * 0.42;
      rig.rHip.rotation.x = -0.85 + p2 * 0.38;
      rig.rKnee.rotation.x = 1.1 - p2 * 0.42;
      if (animatedWheel) animatedWheel.rotation.x += 0.22;

    } else if (type === 'step') {
      rig.pelvis.position.set(0, 0.88 + wave * 0.36, wave * 0.35);
      rig.torsoPivot.rotation.x = 0.15;
      rig.lHip.rotation.x = -0.95 + wave * 0.95;
      rig.lKnee.rotation.x = 1.35 - wave * 1.35;
      rig.rHip.rotation.x = wave * 0.25;
      rig.rKnee.rotation.x = wave * 0.2;

    } else if (type === 'cable') {
      rig.pelvis.position.set(0, 0.88, 0);
      rig.lHip.rotation.z = -wave * 0.65;
      rig.lShoulder.rotation.x = -0.6;
      if (animatedProp) animatedProp.position.y = 0.55 + wave * 0.28;

    } else if (type === 'press') {
      rig.pelvis.position.set(0, 0.48, -0.05);
      rig.lHip.rotation.x = -1.45;
      rig.rHip.rotation.x = -1.45;
      rig.lKnee.rotation.x = 1.45;
      rig.rKnee.rotation.x = 1.45;
      rig.lShoulder.rotation.z = -0.35;
      rig.rShoulder.rotation.z = 0.35;
      rig.lShoulder.rotation.x = -1.7 - wave * 1.1;
      rig.rShoulder.rotation.x = -1.7 - wave * 1.1;
      rig.lElbow.rotation.x = -1.4 + wave * 1.25;
      rig.rElbow.rotation.x = -1.4 + wave * 1.25;

    } else {
      rig.pelvis.position.set(0, 0.10, -0.1);
      rig.torsoPivot.rotation.x = -1.48 + wave * 0.68;
      rig.lHip.rotation.x = -1.1;
      rig.rHip.rotation.x = -1.1;
      rig.lKnee.rotation.x = 1.65;
      rig.rKnee.rotation.x = 1.65;
      rig.lShoulder.rotation.x = -1.8;
      rig.rShoulder.rotation.x = -1.8;
    }

    renderer.render(scene, camera);
    active3DScenes[containerId].raf = requestAnimationFrame(animate);
  }

  active3DScenes[containerId] = { renderer, raf: 0 };
  animate();
}
