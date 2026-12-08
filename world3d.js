window.initWorld3D = function () {
  const container = document.getElementById('canvas-container');
  if (!container || !window.THREE) return;
  container.innerHTML = '';

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0c4a6e);
  scene.fog = new THREE.FogExp2(0x0e7490, 0.022);

  const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 150);
  camera.position.set(0, 5.2, 11.5);
  camera.lookAt(0, 1.5, 0);

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);

  const hemiLight = new THREE.HemisphereLight(0xfef08a, 0x0369a1, 1.1);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight(0xfde047, 1.4);
  sunLight.position.set(10, 18, 12);
  scene.add(sunLight);

  const oceanGeo = new THREE.PlaneGeometry(120, 120, 36, 36);
  const oceanMat = new THREE.MeshStandardMaterial({
    color: 0x0284c7,
    emissive: 0x0369a1,
    emissiveIntensity: 0.3,
    roughness: 0.25,
    metalness: 0.7,
    flatShading: true
  });
  const ocean = new THREE.Mesh(oceanGeo, oceanMat);
  ocean.rotation.x = -Math.PI / 2;
  scene.add(ocean);

  const ship = new THREE.Group();
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x7c2d12, flatShading: true });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.8, roughness: 0.2 });
  const sailMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, side: THREE.DoubleSide, flatShading: true });

  const hull = new THREE.Mesh(new THREE.BoxGeometry(2.0, 1.0, 4.8), woodMat);
  hull.position.y = 0.5;
  ship.add(hull);

  const deckTrim = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.2, 5.0), goldMat);
  deckTrim.position.y = 1.05;
  ship.add(deckTrim);

  const bowsprit = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.12, 2.2), woodMat);
  bowsprit.rotation.x = Math.PI / 3;
  bowsprit.position.set(0, 1.3, 3.0);
  ship.add(bowsprit);

  [-1.2, 0.2, 1.5].forEach((zPos, idx) => {
    const h = idx === 1 ? 4.2 : 3.2;
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.11, h), woodMat);
    mast.position.set(0, 1.0 + h / 2, zPos);
    ship.add(mast);

    const sailW = idx === 1 ? 2.6 : 1.9;
    const sailH = idx === 1 ? 1.8 : 1.3;
    const sail = new THREE.Mesh(new THREE.BoxGeometry(sailW, sailH, 0.08), sailMat);
    sail.position.set(0, 1.3 + h / 2, zPos + 0.12);
    ship.add(sail);
  });
  const redFlag = new THREE.Mesh(
    new THREE.BoxGeometry(0.8, 0.45, 0.05),
    new THREE.MeshStandardMaterial({ color: 0xdc2626 })
  );
  redFlag.position.set(0.4, 5.1, 0.2);
  ship.add(redFlag);

  const lanternMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
  [[-1.0, 1.3, 2.2], [1.0, 1.3, 2.2], [-1.0, 1.4, -2.2], [1.0, 1.4, -2.2]].forEach(pos => {
    const lantern = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.32, 0.22), lanternMat);
    lantern.position.set(pos[0], pos[1], pos[2]);
    ship.add(lantern);
  });

  const lanternGlow = new THREE.PointLight(0xfde047, 1.5, 8);
  lanternGlow.position.set(0, 2.2, 0);
  ship.add(lanternGlow);

  scene.add(ship);

  const rockMat = new THREE.MeshStandardMaterial({ color: 0x334155, flatShading: true });
  const treeMat = new THREE.MeshStandardMaterial({ color: 0x15803d, flatShading: true });

  [[-12, 4, -18, 4.5, 11], [14, 5, -22, 5.5, 14], [-18, 3, -8, 3.5, 8], [16, 3.5, -10, 4, 9]].forEach(data => {
    const cliff = new THREE.Mesh(new THREE.ConeGeometry(data[3], data[4], 7), rockMat);
    cliff.position.set(data[0], data[1], data[2]);
    scene.add(cliff);

    const foliage = new THREE.Mesh(new THREE.DodecahedronGeometry(data[3] * 0.65), treeMat);
    foliage.position.set(data[0], data[1] + data[4] * 0.42, data[2]);
    scene.add(foliage);
  });

  const clock = new THREE.Clock();
  const posAttr = oceanGeo.attributes.position;

  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    for (let i = 0; i < posAttr.count; i++) {
      const x = posAttr.getX(i);
      const y = posAttr.getY(i);
      const wave = Math.sin(x * 0.25 + t * 2.2) * 0.35 + Math.cos(y * 0.25 + t * 1.8) * 0.35;
      posAttr.setZ(i, wave);
    }
    posAttr.needsUpdate = true;

    ship.position.y = Math.sin(t * 2.2) * 0.22;
    ship.rotation.z = Math.sin(t * 1.6) * 0.08;
    ship.rotation.x = Math.cos(t * 1.4) * 0.05;
    ship.rotation.y += 0.004;

    renderer.render(scene, camera);
  }

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  animate();
};

if (window.THREE) {
  window.initWorld3D();
}
