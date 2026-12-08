const tg = window.Telegram?.WebApp;
if (tg) {
  tg.ready();
  tg.expand();
  if (tg.initDataUnsafe?.user?.first_name) {
    document.getElementById('player-name').innerText = tg.initDataUnsafe.user.first_name;
  }
}

const defaultState = {
  gold: 500, gems: 50, playerLv: 1, shipLv: 1,
  heroes: [
    { id: 'H1', name: 'Kaizen Vortex', rarity: 'Legendary', role: 'Fighter', core: 'العاصفة', lv: 1, hp: 1200, atk: 150, skill: 'Storm Slash' },
    { id: 'H2', name: 'Naira Moonveil', rarity: 'Epic', role: 'Mage', core: 'المد والجزر', lv: 1, hp: 900, atk: 180, skill: 'Tidal Wave' },
    { id: 'H3', name: 'Draxen Ironheart', rarity: 'Rare', role: 'Tank', core: 'الحديد', lv: 1, hp: 1600, atk: 95, skill: 'Iron Shield' }
  ],
  islands: [
    { id: 1, name: 'جزيرة المرسى الهادئ', boss: 'قائد القراصنة', enemyHp: 600, enemyAtk: 65, reward: 200 },
    { id: 2, name: 'خليج الضباب القرمزي', boss: 'وحش الأعماق', enemyHp: 1100, enemyAtk: 110, reward: 400 },
    { id: 3, name: 'قلعة الرياح العاتية', boss: 'حارس النواة', enemyHp: 1800, enemyAtk: 165, reward: 750 }
  ]
};

let state = JSON.parse(localStorage.getItem('eternal_sea_v1')) || defaultState;
function saveGame() { localStorage.setItem('eternal_sea_v1', JSON.stringify(state)); updateUI(); }

function updateUI() {
  document.getElementById('gold-val').innerText = state.gold;
  document.getElementById('gems-val').innerText = state.gems;
  document.getElementById('player-lv').innerText = state.playerLv;
  document.getElementById('ship-lv').innerText = state.shipLv;

  let power = state.shipLv * 250;
  state.heroes.forEach(h => power += (h.hp / 5) + (h.atk * 3));
  document.getElementById('total-power').innerText = Math.floor(power);

  document.getElementById('heroes-list').innerHTML = state.heroes.map((h, i) => `
    <div class="card rarity-${h.rarity}">
      <div class="hero-header"><strong>${h.name} (Lv.${h.lv})</strong><span class="badge">${h.rarity}</span></div>
      <div class="sub-text">✨ نواة ${h.core} | مهارة: ${h.skill}</div>
      <div class="stats-row"><span>❤️ ${h.hp}</span><span>⚔️ ${h.atk}</span><span>🛡️ ${h.role}</span></div>
      <button class="btn" onclick="upgradeHero(${i})">ترقية (${h.lv * 100} 🪙)</button>
    </div>
  `).join('');

  document.getElementById('islands-list').innerHTML = state.islands.map(isl => `
    <div class="card">
      <div class="hero-header"><strong>🏝️ ${isl.name}</strong><span class="badge gold">+${isl.reward} 🪙</span></div>
      <div class="sub-text">الزعيم: ${isl.boss} (HP: ${isl.enemyHp})</div>
      <button class="btn btn-danger" onclick="startBattle(${isl.id})">⚔️ إبحار وهجوم</button>
    </div>
  `).join('');
}

function upgradeHero(i) {
  const cost = state.heroes[i].lv * 100;
  if (state.gold < cost) return alert('لا يوجد ذهب كافٍ!');
  state.gold -= cost;
  state.heroes[i].lv++;
  state.heroes[i].hp = Math.floor(state.heroes[i].hp * 1.18);
  state.heroes[i].atk = Math.floor(state.heroes[i].atk * 1.18);
  saveGame();
}

function upgradeShip() {
  if (state.gold < 150) return alert('تحتاج 150 ذهب!');
  state.gold -= 150;
  state.shipLv++;
  saveGame();
}

function switchTab(tab, el) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById('screen-' + tab).classList.add('active');
  if (el) {
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    el.classList.add('active');
  }
}
let battle = null;
function startBattle(id) {
  const isl = state.islands.find(i => i.id === id);
  const pHp = state.heroes.reduce((s, h) => s + h.hp, 0);
  const pAtk = state.heroes.reduce((s, h) => s + h.atk, 0) + (state.shipLv * 25);
  battle = { isl, pMax: pHp, pHp, pAtk, eMax: isl.enemyHp, eHp: isl.enemyHp, eAtk: isl.enemyAtk };
  document.getElementById('enemy-name').innerText = isl.boss;
  document.getElementById('battle-log').innerHTML = `<div>🌊 وصل أسطولك إلى <b>${isl.name}</b>!</div>`;
  document.getElementById('btn-skill').disabled = false;
  updateBars();
  switchTab('battle', null);
}

function updateBars() {
  document.getElementById('enemy-hp-bar').style.width = Math.max(0, (battle.eHp / battle.eMax) * 100) + '%';
  document.getElementById('enemy-hp-text').innerText = `${Math.max(0, battle.eHp)} / ${battle.eMax}`;
  document.getElementById('player-hp-bar').style.width = Math.max(0, (battle.pHp / battle.pMax) * 100) + '%';
  document.getElementById('player-hp-text').innerText = `${Math.max(0, battle.pHp)} / ${battle.pMax}`;
}

function logMsg(msg) {
  const log = document.getElementById('battle-log');
  log.innerHTML += `<div>${msg}</div>`;
  log.scrollTop = log.scrollHeight;
}

function playerAttack(mult) {
  if (!battle || battle.eHp <= 0 || battle.pHp <= 0) return;
  const dmg = Math.floor(battle.pAtk * mult * (0.9 + Math.random() * 0.2));
  battle.eHp -= dmg;
  logMsg(mult > 1 ? `⚡ مهارة العاصفة سببت <b class="gold">${dmg}</b> ضرر!` : `⚔️ هجوم طاقمك سبب <b>${dmg}</b> ضرر.`);
  if (mult > 1) {
    document.getElementById('btn-skill').disabled = true;
    setTimeout(() => { if (battle) document.getElementById('btn-skill').disabled = false; }, 3000);
  }
  if (battle.eHp <= 0) {
    battle.eHp = 0; updateBars();
    state.gold += battle.isl.reward; state.playerLv++; saveGame();
    logMsg(`🏆 <b class="green">انتصار! حصلت على ${battle.isl.reward} ذهب!</b>`);
    return setTimeout(() => switchTab('map', document.querySelectorAll('.nav-item')[2]), 1600);
  }
  setTimeout(() => {
    if (!battle || battle.eHp <= 0) return;
    const eDmg = Math.floor(battle.eAtk * (0.85 + Math.random() * 0.3));
    battle.pHp -= eDmg;
    logMsg(`💥 الزعيم هاجمك وسبب <b class="red">${eDmg}</b> ضرر!`);
    if (battle.pHp <= 0) {
      battle.pHp = 0;
      logMsg(`💀 <b class="red">هزيمة! قم بترقية أبطالك وسفينتك.</b>`);
      setTimeout(() => switchTab('crew', document.querySelectorAll('.nav-item')[1]), 1600);
    }
    updateBars();
  }, 450);
  updateBars();
}

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x071324, 0.035);
const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 4.5, 9); camera.lookAt(0, 1, 0);
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
document.getElementById('canvas-container').appendChild(renderer.domElement);

scene.add(new THREE.AmbientLight(0x38bdf8, 0.8));
const sun = new THREE.DirectionalLight(0xfbbf24, 1.2); sun.position.set(5, 10, 7); scene.add(sun);

const ocean = new THREE.Mesh(new THREE.PlaneGeometry(80, 80, 24, 24), new THREE.MeshStandardMaterial({ color: 0x0369a1, roughness: 0.3, metalness: 0.6, flatShading: true }));
ocean.rotation.x = -Math.PI / 2; scene.add(ocean);

const ship = new THREE.Group();
const hull = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.8, 3.6), new THREE.MeshStandardMaterial({ color: 0x78350f, flatShading: true })); hull.position.y = 0.4; ship.add(hull);
const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 3.2), new THREE.MeshStandardMaterial({ color: 0x451a03 })); mast.position.set(0, 1.8, 0); ship.add(mast);
const sail = new THREE.Mesh(new THREE.BoxGeometry(2.0, 1.6, 0.1), new THREE.MeshStandardMaterial({ color: 0xf8fafc, flatShading: true })); sail.position.set(0, 2.0, 0.1); ship.add(sail);
const flag = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.35, 0.05), new THREE.MeshStandardMaterial({ color: 0xef4444 })); flag.position.set(0.3, 3.3, 0); ship.add(flag);
scene.add(ship);

const clock = new THREE.Clock();
function animate() {
  requestAnimationFrame(animate);
  const t = clock.getElapsedTime();
  ship.position.y = Math.sin(t * 2) * 0.15;
  ship.rotation.z = Math.sin(t * 1.5) * 0.06;
  ship.rotation.y += 0.004;
  renderer.render(scene, camera);
}

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

updateUI();
animate();
