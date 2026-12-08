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
