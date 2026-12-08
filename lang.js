const TRANSLATIONS = {
  en: {
    dir: 'ltr', title: 'LEGENDS OF THE ETERNAL SEA', sub: 'Your Crew. Your Journey.',
    ship: '⛵ Starter Vessel', lv: 'Lv.', power: 'Fleet Power', upgShip: 'Upgrade Ship (150 🪙)',
    crewTitle: '⚔️ Pirate Crew & Heroes', mapTitle: '🗺️ Ocean of Beginnings',
    port: 'Port', crew: 'Crew', map: 'Map', upg: 'Upgrade', sail: 'Sail & Attack',
    atk: '⚔️ Attack', skill: '⚡ Skill', yourCrew: '🛡️ Your Crew', enemy: 'Enemy',
    noGold: 'Not enough Gold!', win: 'Victory! Earned', lose: 'Defeat! Upgrade your crew.'
  },
  ar: {
    dir: 'rtl', title: 'LEGENDS OF THE ETERNAL SEA', sub: 'أساطير البحر الأبدي',
    ship: '⛵ سفينة البداية', lv: 'مستوى', power: 'قوة الأسطول', upgShip: 'تطوير السفينة (150 🪙)',
    crewTitle: '⚔️ طاقم القراصنة والأبطال', mapTitle: '🗺️ بحر البداية',
    port: 'الميناء', crew: 'الطاقم', map: 'الخريطة', upg: 'ترقية', sail: 'إبحار وهجوم',
    atk: '⚔️ هجوم', skill: '⚡ مهارة', yourCrew: '🛡️ طاقمك المقاتل', enemy: 'عدو',
    noGold: 'لا يوجد ذهب كافٍ!', win: 'انتصار! حصلت على', lose: 'هزيمة! قم بترقية أبطالك.'
  },
  es: {
    dir: 'ltr', title: 'LEGENDS OF THE ETERNAL SEA', sub: 'Leyendas del Mar Eterno',
    ship: '⛵ Barco Inicial', lv: 'Niv.', power: 'Poder de Flota', upgShip: 'Mejorar Barco (150 🪙)',
    crewTitle: '⚔️ Tripulación y Héroes', mapTitle: '🗺️ Océano de los Inicios',
    port: 'Puerto', crew: 'Equipo', map: 'Mapa', upg: 'Mejorar', sail: 'Zarpar y Atacar',
    atk: '⚔️ Atacar', skill: '⚡ Habilidad', yourCrew: '🛡️ Tu Equipo', enemy: 'Enemigo',
    noGold: '¡Oro insuficiente!', win: '¡Victoria! Ganaste', lose: '¡Derrota! Mejora tu equipo.'
  },
  fr: {
    dir: 'ltr', title: 'LEGENDS OF THE ETERNAL SEA', sub: 'Légendes de la Mer Éternelle',
    ship: '⛵ Navire de Départ', lv: 'Niv.', power: 'Puissance de Flotte', upgShip: 'Améliorer Navire (150 🪙)',
    crewTitle: '⚔️ Équipage et Héros', mapTitle: '🗺️ Océan des Débuts',
    port: 'Port', crew: 'Équipage', map: 'Carte', upg: 'Améliorer', sail: 'Naviguer et Attaquer',
    atk: '⚔️ Attaquer', skill: '⚡ Compétence', yourCrew: '🛡️ Votre Équipage', enemy: 'Ennemi',
    noGold: 'Or insuffisant !', win: 'Victoire ! Vous gagnez', lose: 'Défaite ! Améliorez vos héros.'
  }
};

let currentLang = localStorage.getItem('eternal_sea_lang') || (navigator.language.slice(0,2) in TRANSLATIONS ? navigator.language.slice(0,2) : 'en');
window.t = (key) => TRANSLATIONS[currentLang]?.[key] || TRANSLATIONS['en'][key];
window.applyTranslations = () => {
  document.documentElement.dir = t('dir');
  document.getElementById('lang-select').value = currentLang;
  ['title','sub','ship','lv','power','upgShip','crewTitle','mapTitle','port','crew','map','atk','yourCrew','enemy'].forEach(id => {
    const el = document.getElementById('t-' + id);
    if (el) el.innerText = t(id);
  });
  document.getElementById('btn-skill').innerText = t('skill');
};
window.changeLang = (lang) => {
  currentLang = lang;
  localStorage.setItem('eternal_sea_lang', lang);
  applyTranslations();
  if (window.updateUI) window.updateUI();
};
