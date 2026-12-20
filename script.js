// =========================================================================
// MORTAL KOMBAT: SHADOW TOURNAMENT — macOS 27 Liquid Glass + 10-Language i18n
// =========================================================================

const LANGS = [
  { code: 'ru', badge: 'RU', flag: '🇷🇺', name: 'Русский' },
  { code: 'en', badge: 'EN', flag: '🇺🇸', name: 'English' },
  { code: 'es', badge: 'ES', flag: '🇪🇸', name: 'Español' },
  { code: 'fr', badge: 'FR', flag: '🇫🇷', name: 'Français' },
  { code: 'zh-CN', badge: 'ZH-CN', flag: '🇨🇳', name: '简体中文' },
  { code: 'zh-TW', badge: 'ZH-TW', flag: '🇹🇼', name: '繁體中文' },
  { code: 'kk', badge: 'KK', flag: '🇰🇿', name: 'Қазақша' },
  { code: 'be', badge: 'BY', flag: '🇧🇾', name: 'Беларуская' },
  { code: 'uk', badge: 'UK', flag: '🇺🇦', name: 'Українська' },
  { code: 'uz', badge: 'UZ', flag: '🇺🇿', name: 'Oʻzbekcha' }
];

const ACCENTS = [
  { id: 'amber', color: '#f59e0b' }, { id: 'rose', color: '#f43f5e' },
  { id: 'cyan', color: '#22d3ee' },  { id: 'purple', color: '#a855f7' },
  { id: 'emerald', color: '#10b981' },{ id: 'blue', color: '#3b82f6' },
  { id: 'indigo', color: '#6366f1' },{ id: 'lime', color: '#84cc16' }
];

const I18N = {
  ru: {
    subtitle: 'Тень Турнира • macOS 27 Liquid Glass',
    btnRoster: 'Выбор бойцов', btnMoves: 'Приёмы', pause: 'Пауза', resume: 'Продолжить', restart: 'Заново',
    modeLabel: 'Режим:', mode1p: '1P vs ИИ', mode2p: '2 Игрока', modePractice: 'Тренировка',
    aiLabel: 'ИИ:', aiEasy: 'Новичок', aiNormal: 'Воин', aiHard: 'Мастер (Шао Кан)',
    arenaLabel: 'Арена:', arenaPit: 'Мост Ямы (The Pit)', arenaTemple: 'Храм Старших Богов', arenaNether: 'Преисподняя (Netherrealm)',
    streakLabel: 'Серия побед P1:', chooseFighter: 'ВЫБЕРИ СВОЕГО БОЙЦА',
    chooseSub: 'Кликните на карточку для выбора Игрока 1 и соперника, затем нажмите «В БОЙ!»',
    pickingP1: 'Выбираем: Игрок 1', pickingP2: 'Выбираем: Соперник', startFight: '🔥 В БОЙ! (FIGHT!)',
    tipHtml: '💡 <strong>Совет:</strong> Зажмите <kbd>S</kbd> + <kbd>F</kbd> для сокрушительного Апперкота!',
    movesTitle: '📜 СПИСОК ПРИЁМОВ И УПРАВЛЕНИЕ', close: '✕ Закрыть', backToFight: 'Вернуться к бою',
    moveLabel: 'Движение:', readyHint: 'Готовность к бою! Используйте клавиши или кнопки на экране.',
    actPunch: '👊 Рука', actKick: '🦶 Нога', actBlock: '🛡️ Блок', actSpec1: '⚡ Спец 1', actSpec2: '🔥 Спец 2', actXray: '💀 X-RAY / FATALITY',
    spec1Lbl: 'Спец 1:', spec2Lbl: 'Спец 2:', fatalityLbl: 'Fatality:',
    p1KeysTitle: '⌨️ Клавиатура — Игрок 1', p2KeysTitle: '⌨️ Клавиатура — Игрок 2 (Режим 2P)',
    specialsTitle: '🔥 Уникальные Спецприёмы и Fatality Бойцов',
    p1Lines: [
      'A / D — Движение влево / вправо', 'W — Прыжок | S — Присед',
      'F — Быстрый удар рукой (комбо x3)', 'G — Сильный удар ногой',
      'S + F — Апперкот (подбрасывает вверх)', 'S + G — Подсечка (сбивает с ног)',
      'H — Блок (снижает урон на 80%)', 'R — Спецприём 1 (25% энергии)',
      'T — Спецприём 2 (30% энергии)', 'Y — X-RAY Удар (100% энергии) / FATALITY!'
    ],
    p2Lines: [
      '← / → — Движение влево / вправо', '↑ — Прыжок | ↓ — Присед',
      'J — Быстрый удар рукой (комбо x3)', 'K — Удар ногой',
      '↓ + J — Апперкот | ↓ + K — Подсечка', 'L — Блок',
      'U — Спецприём 1 (25% энергии)', 'I — Спецприём 2 (30% энергии)',
      'O — X-RAY Удар / FATALITY!'
    ],
    needSpec1: 'Недостаточно энергии для Спецприёма 1 (нужно 25%)!',
    needSpec2: 'Недостаточно энергии для Спецприёма 2 (нужно 30%)!',
    needXray: 'X-RAY требует 100% энергии или здоровье ниже 30%!',
    frozenMsg: '{name} заморожен!', pulledMsg: 'GET OVER HERE! Противник притянут для комбо!',
    practiceHeal: 'Тренировка: Здоровье соперника восстановлено!',
    finishHint: '💀 FINISH HIM! Нажмите [Y] или кнопку X-RAY / FATALITY ({fatality})!',
    matchWinHint: '🏆 Победитель матча: {name}! Нажмите «Заново» или выберите новых бойцов.',
    roundBanner: 'РАУНД {n}', roundFor: 'РАУНД ЗА {name}!', winsBanner: '{name} ПОБЕДИЛ!',
    pausedBanner: 'ПАУЗА', vsHint: '{p1} против {p2}! Приготовьтесь к бою!',
    uppercutBanner: 'TOASTY! АППЕРКОТ!', hitsCombo: '{n} HITS COMBO!',
    f_scorpion_name: 'Скорпион', f_scorpion_title: 'Призрак Преисподней', f_scorpion_s1: 'Гарпун Кунай', f_scorpion_s2: 'Адское Пламя', f_scorpion_fat: 'Дыхание Дракона',
    f_subzero_name: 'Саб-Зиро', f_subzero_title: 'Грандмастер Лин Куэй', f_subzero_s1: 'Ледяной Шар', f_subzero_s2: 'Ледяной Подкат', f_subzero_fat: 'Абсолютный Ноль',
    f_raiden_name: 'Райдэн', f_raiden_title: 'Бог Грома', f_raiden_s1: 'Разряд Молнии', f_raiden_s2: 'Полёт Грома', f_raiden_fat: 'Гнев Небес',
    f_kitana_name: 'Китана', f_kitana_title: 'Принцесса Эдении', f_kitana_s1: 'Стальной Веер', f_kitana_s2: 'Удар из Тени', f_kitana_fat: 'Вихрь Клинков'
  },
  en: {
    subtitle: 'Shadow Tournament • macOS 27 Liquid Glass',
    btnRoster: 'Fighters', btnMoves: 'Move List', pause: 'Pause', resume: 'Resume', restart: 'Restart',
    modeLabel: 'Mode:', mode1p: '1P vs AI', mode2p: '2 Players', modePractice: 'Practice',
    aiLabel: 'AI:', aiEasy: 'Novice', aiNormal: 'Warrior', aiHard: 'Master (Shao Kahn)',
    arenaLabel: 'Arena:', arenaPit: 'The Pit Bridge', arenaTemple: 'Elder Gods Temple', arenaNether: 'Netherrealm',
    streakLabel: 'P1 Win Streak:', chooseFighter: 'CHOOSE YOUR FIGHTER',
    chooseSub: 'Click a card to select Player 1 and opponent, then press FIGHT!',
    pickingP1: 'Selecting: Player 1', pickingP2: 'Selecting: Opponent', startFight: '🔥 FIGHT!',
    tipHtml: '💡 <strong>Tip:</strong> Hold <kbd>S</kbd> + <kbd>F</kbd> for a crushing Uppercut!',
    movesTitle: '📜 MOVE LIST & CONTROLS', close: '✕ Close', backToFight: 'Back to Fight',
    moveLabel: 'Move:', readyHint: 'Ready to fight! Use keyboard keys or on-screen controls.',
    actPunch: '👊 Punch', actKick: '🦶 Kick', actBlock: '🛡️ Block', actSpec1: '⚡ Spec 1', actSpec2: '🔥 Spec 2', actXray: '💀 X-RAY / FATALITY',
    spec1Lbl: 'Spec 1:', spec2Lbl: 'Spec 2:', fatalityLbl: 'Fatality:',
    p1KeysTitle: '⌨️ Keyboard — Player 1', p2KeysTitle: '⌨️ Keyboard — Player 2 (2P Mode)',
    specialsTitle: '🔥 Unique Specials & Fatalities',
    p1Lines: [
      'A / D — Move Left / Right', 'W — Jump | S — Crouch',
      'F — Fast Punch (3-hit combo)', 'G — Heavy Kick',
      'S + F — Uppercut (launches up)', 'S + G — Sweep (knockdown)',
      'H — Block (reduces damage by 80%)', 'R — Special 1 (25% energy)',
      'T — Special 2 (30% energy)', 'Y — X-RAY (100% energy) / FATALITY!'
    ],
    p2Lines: [
      '← / → — Move Left / Right', '↑ — Jump | ↓ — Crouch',
      'J — Fast Punch (3-hit combo)', 'K — Heavy Kick',
      '↓ + J — Uppercut | ↓ + K — Sweep', 'L — Block',
      'U — Special 1 (25% energy)', 'I — Special 2 (30% energy)',
      'O — X-RAY / FATALITY!'
    ],
    needSpec1: 'Not enough energy for Special 1 (25% required)!',
    needSpec2: 'Not enough energy for Special 2 (30% required)!',
    needXray: 'X-RAY requires 100% energy or HP below 30%!',
    frozenMsg: '{name} is frozen!', pulledMsg: 'GET OVER HERE! Opponent pulled in for a combo!',
    practiceHeal: 'Practice: Opponent health restored!',
    finishHint: '💀 FINISH HIM! Press [Y] or X-RAY / FATALITY ({fatality})!',
    matchWinHint: '🏆 Match winner: {name}! Click Restart or pick new fighters.',
    roundBanner: 'ROUND {n}', roundFor: '{name} TAKES THE ROUND!', winsBanner: '{name} WINS!',
    pausedBanner: 'PAUSED', vsHint: '{p1} vs {p2}! Get ready to fight!',
    uppercutBanner: 'TOASTY! UPPERCUT!', hitsCombo: '{n} HITS COMBO!',
    f_scorpion_name: 'Scorpion', f_scorpion_title: 'Netherrealm Specter', f_scorpion_s1: 'Kunai Spear', f_scorpion_s2: 'Hellfire', f_scorpion_fat: 'Dragon Breath',
    f_subzero_name: 'Sub-Zero', f_subzero_title: 'Lin Kuei Grandmaster', f_subzero_s1: 'Ice Ball', f_subzero_s2: 'Ice Slide', f_subzero_fat: 'Absolute Zero',
    f_raiden_name: 'Raiden', f_raiden_title: 'God of Thunder', f_raiden_s1: 'Lightning Bolt', f_raiden_s2: 'Thunder Fly', f_raiden_fat: 'Wrath of Heavens',
    f_kitana_name: 'Kitana', f_kitana_title: 'Princess of Edenia', f_kitana_s1: 'Steel Fan', f_kitana_s2: 'Shadow Strike', f_kitana_fat: 'Blade Vortex'
  },
  es: {
    subtitle: 'Torneo de Sombras • macOS 27 Liquid Glass',
    btnRoster: 'Luchadores', btnMoves: 'Movimientos', pause: 'Pausa', resume: 'Reanudar', restart: 'Reiniciar',
    modeLabel: 'Modo:', mode1p: '1P vs IA', mode2p: '2 Jugadores', modePractice: 'Práctica',
    aiLabel: 'IA:', aiEasy: 'Novato', aiNormal: 'Guerrero', aiHard: 'Maestro (Shao Kahn)',
    arenaLabel: 'Arena:', arenaPit: 'Puente del Pozo (The Pit)', arenaTemple: 'Templo Dioses Antiguos', arenaNether: 'Inframundo',
    streakLabel: 'Racha P1:', chooseFighter: 'ELIGE TU LUCHADOR',
    chooseSub: 'Haz clic en una tarjeta para P1 y rival, luego pulsa ¡LUCHAR!',
    pickingP1: 'Eligiendo: Jugador 1', pickingP2: 'Eligiendo: Rival', startFight: '🔥 ¡LUCHAR! (FIGHT!)',
    tipHtml: '💡 <strong>Consejo:</strong> Mantén <kbd>S</kbd> + <kbd>F</kbd> para un Gancho devastador!',
    movesTitle: '📜 MOVIMIENTOS Y CONTROLES', close: '✕ Cerrar', backToFight: 'Volver al combate',
    moveLabel: 'Mover:', readyHint: '¡Listo para luchar! Usa teclado o botones en pantalla.',
    actPunch: '👊 Puño', actKick: '🦶 Patada', actBlock: '🛡️ Bloqueo', actSpec1: '⚡ Esp 1', actSpec2: '🔥 Esp 2', actXray: '💀 X-RAY / FATALITY',
    spec1Lbl: 'Esp 1:', spec2Lbl: 'Esp 2:', fatalityLbl: 'Fatality:',
    p1KeysTitle: '⌨️ Teclado — Jugador 1', p2KeysTitle: '⌨️ Teclado — Jugador 2 (2P)',
    specialsTitle: '🔥 Especiales y Fatalities',
    p1Lines: ['A / D — Izquierda / Derecha', 'W — Saltar | S — Agacharse', 'F — Puño | G — Patada', 'S + F — Gancho | S + G — Barrida', 'H — Bloqueo (80%)', 'R — Esp 1 (25%) | T — Esp 2 (30%)', 'Y — X-RAY / FATALITY!'],
    p2Lines: ['← / → — Izquierda / Derecha', '↑ — Saltar | ↓ — Agacharse', 'J — Puño | K — Patada', '↓ + J — Gancho | ↓ + K — Barrida', 'L — Bloqueo', 'U — Esp 1 | I — Esp 2 | O — X-RAY'],
    needSpec1: '¡Falta energía para Especial 1 (25%)!', needSpec2: '¡Falta energía para Especial 2 (30%)!',
    needXray: '¡X-RAY requiere 100% energía o HP < 30%!',
    frozenMsg: '¡{name} congelado!', pulledMsg: '¡GET OVER HERE! ¡Rival atraído!',
    practiceHeal: 'Práctica: ¡Salud restaurada!', finishHint: '💀 ¡FINISH HIM! Pulsa [Y] ({fatality})!',
    matchWinHint: '🏆 Ganador: {name}!', roundBanner: 'RONDA {n}', roundFor: '¡RONDA PARA {name}!',
    winsBanner: '¡{name} GANA!', pausedBanner: 'PAUSA', vsHint: '¡{p1} vs {p2}!',
    uppercutBanner: '¡TOASTY! ¡GANCHO!', hitsCombo: '¡COMBO {n} GOLPES!',
    f_scorpion_name: 'Scorpion', f_scorpion_title: 'Espectro del Inframundo', f_scorpion_s1: 'Arpón Kunai', f_scorpion_s2: 'Fuego Infernal', f_scorpion_fat: 'Aliento de Dragón',
    f_subzero_name: 'Sub-Zero', f_subzero_title: 'Gran Maestro Lin Kuei', f_subzero_s1: 'Bola de Hielo', f_subzero_s2: 'Deslizamiento', f_subzero_fat: 'Cero Absoluto',
    f_raiden_name: 'Raiden', f_raiden_title: 'Dios del Trueno', f_raiden_s1: 'Rayo', f_raiden_s2: 'Vuelo del Trueno', f_raiden_fat: 'Ira Celestial',
    f_kitana_name: 'Kitana', f_kitana_title: 'Princesa de Edenia', f_kitana_s1: 'Abanico de Acero', f_kitana_s2: 'Golpe Sombra', f_kitana_fat: 'Vórtice de Hojas'
  },
  fr: {
    subtitle: 'Tournoi des Ombres • macOS 27 Liquid Glass',
    btnRoster: 'Combattants', btnMoves: 'Coups', pause: 'Pause', resume: 'Reprendre', restart: 'Rejouer',
    modeLabel: 'Mode :', mode1p: '1J vs IA', mode2p: '2 Joueurs', modePractice: 'Entraînement',
    aiLabel: 'IA :', aiEasy: 'Novice', aiNormal: 'Guerrier', aiHard: 'Maître (Shao Kahn)',
    arenaLabel: 'Arène :', arenaPit: 'Pont de la Fosse', arenaTemple: 'Temple des Dieux', arenaNether: 'Royaume du Nether',
    streakLabel: 'Série J1 :', chooseFighter: 'CHOISISSEZ VOTRE COMBATTANT',
    chooseSub: 'Cliquez pour choisir J1 et adversaire, puis lancez le combat !',
    pickingP1: 'Choix : Joueur 1', pickingP2: 'Choix : Adversaire', startFight: '🔥 COMBATTRE !',
    tipHtml: '💡 <strong>Astuce :</strong> Maintenez <kbd>S</kbd> + <kbd>F</kbd> pour un Uppercut !',
    movesTitle: '📜 COUPS ET COMMANDES', close: '✕ Fermer', backToFight: 'Retour au combat',
    moveLabel: 'Bouger :', readyHint: 'Prêt au combat ! Clavier ou boutons à l’écran.',
    actPunch: '👊 Poing', actKick: '🦶 Pied', actBlock: '🛡️ Garde', actSpec1: '⚡ Spéc 1', actSpec2: '🔥 Spéc 2', actXray: '💀 X-RAY / FATALITY',
    spec1Lbl: 'Spéc 1 :', spec2Lbl: 'Spéc 2 :', fatalityLbl: 'Fatality :',
    p1KeysTitle: '⌨️ Clavier — Joueur 1', p2KeysTitle: '⌨️ Clavier — Joueur 2 (2J)',
    specialsTitle: '🔥 Coups Spéciaux & Fatalities',
    p1Lines: ['A / D — Gauche / Droite', 'W — Saut | S — Baisser', 'F — Poing | G — Pied', 'S + F — Uppercut | S + G — Balayage', 'H — Garde (80%)', 'R — Spéc 1 (25%) | T — Spéc 2 (30%)', 'Y — X-RAY / FATALITY !'],
    p2Lines: ['← / → — Gauche / Droite', '↑ — Saut | ↓ — Baisser', 'J — Poing | K — Pied', '↓ + J — Uppercut | ↓ + K — Balayage', 'L — Garde', 'U — Spéc 1 | I — Spéc 2 | O — X-RAY'],
    needSpec1: 'Énergie insuffisante pour Spéc 1 (25%) !', needSpec2: 'Énergie insuffisante pour Spéc 2 (30%) !',
    needXray: 'X-RAY demande 100% énergie ou PV < 30% !',
    frozenMsg: '{name} est gelé !', pulledMsg: 'GET OVER HERE ! Adversaire attiré !',
    practiceHeal: 'Entraînement : Santé restaurée !', finishHint: '💀 FINISH HIM ! Appuyez sur [Y] ({fatality}) !',
    matchWinHint: '🏆 Vainqueur : {name} !', roundBanner: 'ROUND {n}', roundFor: 'ROUND POUR {name} !',
    winsBanner: '{name} GAGNE !', pausedBanner: 'PAUSE', vsHint: '{p1} contre {p2} !',
    uppercutBanner: 'TOASTY ! UPPERCUT !', hitsCombo: 'COMBO {n} COUPS !',
    f_scorpion_name: 'Scorpion', f_scorpion_title: 'Spectre du Nether', f_scorpion_s1: 'Harpon Kunai', f_scorpion_s2: 'Feu Infernal', f_scorpion_fat: 'Souffle du Dragon',
    f_subzero_name: 'Sub-Zero', f_subzero_title: 'Grand Maître Lin Kuei', f_subzero_s1: 'Boule de Glace', f_subzero_s2: 'Glissade', f_subzero_fat: 'Zéro Absolu',
    f_raiden_name: 'Raiden', f_raiden_title: 'Dieu du Tonnerre', f_raiden_s1: 'Éclair', f_raiden_s2: 'Vol du Tonnerre', f_raiden_fat: 'Colère Céleste',
    f_kitana_name: 'Kitana', f_kitana_title: 'Princesse d’Edenia', f_kitana_s1: 'Éventail d’Acier', f_kitana_s2: 'Frappe de l’Ombre', f_kitana_fat: 'Vortex de Lames'
  },
  'zh-CN': {
    subtitle: '暗影锦标赛 • macOS 27 液态玻璃',
    btnRoster: '选择角色', btnMoves: '出招表', pause: '暂停', resume: '继续', restart: '重开',
    modeLabel: '模式：', mode1p: '单人 vs AI', mode2p: '双人对战', modePractice: '训练模式',
    aiLabel: '难度：', aiEasy: '新手', aiNormal: '战士', aiHard: '大师 (绍康)',
    arenaLabel: '场地：', arenaPit: '深渊之桥', arenaTemple: '古神神殿', arenaNether: '地狱界',
    streakLabel: 'P1 连胜：', chooseFighter: '选择你的战士',
    chooseSub: '点击卡片选择 1P 与对手，然后点击开始战斗！',
    pickingP1: '正在选择：玩家 1', pickingP2: '正在选择：对手', startFight: '🔥 开战！(FIGHT!)',
    tipHtml: '💡 <strong>提示：</strong>按住 <kbd>S</kbd> + <kbd>F</kbd> 施放强力上勾拳！',
    movesTitle: '📜 出招表与按键', close: '✕ 关闭', backToFight: '返回战斗',
    moveLabel: '移动：', readyHint: '准备战斗！使用键盘或屏幕按键操作。',
    actPunch: '👊 拳击', actKick: '🦶 踢腿', actBlock: '🛡️ 防御', actSpec1: '⚡ 必杀 1', actSpec2: '🔥 必杀 2', actXray: '💀 X-RAY / 终结技',
    spec1Lbl: '必杀 1：', spec2Lbl: '必杀 2：', fatalityLbl: '终结技：',
    p1KeysTitle: '⌨️ 键盘 — 玩家 1', p2KeysTitle: '⌨️ 键盘 — 玩家 2 (双人)',
    specialsTitle: '🔥 角色专属必杀技与终结技',
    p1Lines: ['A / D — 左右移动', 'W — 跳跃 | S — 下蹲', 'F — 快拳 | G — 重踢', 'S + F — 上勾拳 | S + G — 扫腿', 'H — 防御 (减伤80%)', 'R — 必杀1 (25%) | T — 必杀2 (30%)', 'Y — X-RAY / FATALITY!'],
    p2Lines: ['← / → — 左右移动', '↑ — 跳跃 | ↓ — 下蹲', 'J — 快拳 | K — 重踢', '↓ + J — 上勾拳 | ↓ + K — 扫腿', 'L — 防御', 'U — 必杀1 | I — 必杀2 | O — X-RAY'],
    needSpec1: '必杀 1 能量不足 (需 25%)！', needSpec2: '必杀 2 能量不足 (需 30%)！',
    needXray: 'X-RAY 需要 100% 能量或生命低于 30%！',
    frozenMsg: '{name} 被冻结！', pulledMsg: 'GET OVER HERE! 对手已被拉近！',
    practiceHeal: '训练：对手生命已恢复！', finishHint: '💀 FINISH HIM! 按 [Y] 释放终结技 ({fatality})！',
    matchWinHint: '🏆 胜者：{name}！', roundBanner: '第 {n} 回合', roundFor: '{name} 拿下本回合！',
    winsBanner: '{name} 获胜！', pausedBanner: '暂停', vsHint: '{p1} 对阵 {p2}！',
    uppercutBanner: 'TOASTY! 上勾拳！', hitsCombo: '{n} 连击！',
    f_scorpion_name: '蝎子', f_scorpion_title: '地狱幽灵', f_scorpion_s1: '苦无链矛', f_scorpion_s2: '地狱之火', f_scorpion_fat: '巨龙吐息',
    f_subzero_name: '绝对零度', f_subzero_title: '林鬼宗师', f_subzero_s1: '冰球', f_subzero_s2: '寒冰滑铲', f_subzero_fat: '绝对零度',
    f_raiden_name: '雷电', f_raiden_title: '雷霆之神', f_raiden_s1: '闪电束', f_raiden_s2: '雷霆飞扑', f_raiden_fat: '天穹之怒',
    f_kitana_name: '吉塔娜', f_kitana_title: '伊甸公主', f_kitana_s1: '钢铁折扇', f_kitana_s2: '暗影突袭', f_kitana_fat: '刀刃漩涡'
  },
  'zh-TW': {
    subtitle: '暗影錦標賽 • macOS 27 液態玻璃',
    btnRoster: '選擇角色', btnMoves: '出招表', pause: '暫停', resume: '繼續', restart: '重開',
    modeLabel: '模式：', mode1p: '單人 vs AI', mode2p: '雙人對戰', modePractice: '訓練模式',
    aiLabel: '難度：', aiEasy: '新手', aiNormal: '戰士', aiHard: '大師 (紹康)',
    arenaLabel: '場地：', arenaPit: '深淵之橋', arenaTemple: '古神神殿', arenaNether: '地獄界',
    streakLabel: 'P1 連勝：', chooseFighter: '選擇你的戰士',
    chooseSub: '點擊卡片選擇 1P 與對手，然後點擊開始戰鬥！',
    pickingP1: '正在選擇：玩家 1', pickingP2: '正在選擇：對手', startFight: '🔥 開戰！(FIGHT!)',
    tipHtml: '💡 <strong>提示：</strong>按住 <kbd>S</kbd> + <kbd>F</kbd> 施放強力上勾拳！',
    movesTitle: '📜 出招表與按鍵', close: '✕ 關閉', backToFight: '返回戰鬥',
    moveLabel: '移動：', readyHint: '準備戰鬥！使用鍵盤或螢幕按鍵操作。',
    actPunch: '👊 拳擊', actKick: '🦶 踢腿', actBlock: '🛡️ 防禦', actSpec1: '⚡ 必殺 1', actSpec2: '🔥 必殺 2', actXray: '💀 X-RAY / 終結技',
    spec1Lbl: '必殺 1：', spec2Lbl: '必殺 2：', fatalityLbl: '終結技：',
    p1KeysTitle: '⌨️ 鍵盤 — 玩家 1', p2KeysTitle: '⌨️ 鍵盤 — 玩家 2 (雙人)',
    specialsTitle: '🔥 角色專屬必殺技與終結技',
    p1Lines: ['A / D — 左右移動', 'W — 跳躍 | S — 下蹲', 'F — 快拳 | G — 重踢', 'S + F — 上勾拳 | S + G — 掃腿', 'H — 防禦 (減傷80%)', 'R — 必殺1 (25%) | T — 必殺2 (30%)', 'Y — X-RAY / FATALITY!'],
    p2Lines: ['← / → — 左右移動', '↑ — 跳躍 | ↓ — 下蹲', 'J — 快拳 | K — 重踢', '↓ + J — 上勾拳 | ↓ + K — 掃腿', 'L — 防禦', 'U — 必殺1 | I — 必殺2 | O — X-RAY'],
    needSpec1: '必殺 1 能量不足 (需 25%)！', needSpec2: '必殺 2 能量不足 (需 30%)！',
    needXray: 'X-RAY 需要 100% 能量或生命低於 30%！',
    frozenMsg: '{name} 被凍結！', pulledMsg: 'GET OVER HERE! 對手已被拉近！',
    practiceHeal: '訓練：對手生命已恢復！', finishHint: '💀 FINISH HIM! 按 [Y] 釋放終結技 ({fatality})！',
    matchWinHint: '🏆 勝者：{name}！', roundBanner: '第 {n} 回合', roundFor: '{name} 拿下本回合！',
    winsBanner: '{name} 獲勝！', pausedBanner: '暫停', vsHint: '{p1} 對陣 {p2}！',
    uppercutBanner: 'TOASTY! 上勾拳！', hitsCombo: '{n} 連擊！',
    f_scorpion_name: '蠍子', f_scorpion_title: '地獄幽靈', f_scorpion_s1: '苦無鏈矛', f_scorpion_s2: '地獄之火', f_scorpion_fat: '巨龍吐息',
    f_subzero_name: '絕對零度', f_subzero_title: '林鬼宗師', f_subzero_s1: '冰球', f_subzero_s2: '寒冰滑鏟', f_subzero_fat: '絕對零度',
    f_raiden_name: '雷電', f_raiden_title: '雷霆之神', f_raiden_s1: '閃電束', f_raiden_s2: '雷霆飛撲', f_raiden_fat: '天穹之怒',
    f_kitana_name: '吉塔娜', f_kitana_title: '伊甸公主', f_kitana_s1: '鋼鐵折扇', f_kitana_s2: '暗影突襲', f_kitana_fat: '刀刃漩渦'
  },
  kk: {
    subtitle: 'Көлеңке Турнирі • macOS 27 Liquid Glass',
    btnRoster: 'Жауынгерлер', btnMoves: 'Тәсілдер', pause: 'Кідіріс', resume: 'Жалғастыру', restart: 'Қайта',
    modeLabel: 'Режим:', mode1p: '1P vs ЖИ', mode2p: '2 Ойыншы', modePractice: 'Жаттығу',
    aiLabel: 'ЖИ:', aiEasy: 'Бастауыш', aiNormal: 'Жауынгер', aiHard: 'Шебер (Шао Кан)',
    arenaLabel: 'Арена:', arenaPit: 'Шұңқыр көпірі', arenaTemple: 'Ежелгі Құдайлар ғибадатханасы', arenaNether: 'Тозақ әлемі',
    streakLabel: 'P1 жеңіс сериясы:', chooseFighter: 'ЖАУЫНГЕРДІ ТАҢДАҢЫЗ',
    chooseSub: '1P және қарсыласты таңдап, «ҰРЫСҚА!» батырмасын басыңыз',
    pickingP1: 'Таңдау: Ойыншы 1', pickingP2: 'Таңдау: Қарсылас', startFight: '🔥 ҰРЫСҚА! (FIGHT!)',
    tipHtml: '💡 <strong>Кеңес:</strong> Апперкот үшін <kbd>S</kbd> + <kbd>F</kbd> басыңыз!',
    movesTitle: '📜 ТӘСІЛДЕР МЕН БАСҚАРУ', close: '✕ Жабу', backToFight: 'Ұрысқа оралу',
    moveLabel: 'Қозғалыс:', readyHint: 'Ұрысқа дайын! Пернетақтаны немесе экран батырмаларын қолданыңыз.',
    actPunch: '👊 Қол', actKick: '🦶 Аяқ', actBlock: '🛡️ Блок', actSpec1: '⚡ Арн. 1', actSpec2: '🔥 Арн. 2', actXray: '💀 X-RAY / FATALITY',
    spec1Lbl: 'Арн. 1:', spec2Lbl: 'Арн. 2:', fatalityLbl: 'Fatality:',
    p1KeysTitle: '⌨️ Пернетақта — Ойыншы 1', p2KeysTitle: '⌨️ Пернетақта — Ойыншы 2 (2P)',
    specialsTitle: '🔥 Ерекше тәсілдер мен Fatality',
    p1Lines: ['A / D — Солға / Оңға', 'W — Секіру | S — Отыру', 'F — Қол соққысы | G — Тебу', 'S + F — Апперкот | S + G — Аяқтан шалу', 'H — Блок (80%)', 'R — Арн. 1 (25%) | T — Арн. 2 (30%)', 'Y — X-RAY / FATALITY!'],
    p2Lines: ['← / → — Солға / Оңға', '↑ — Секіру | ↓ — Отыру', 'J — Қол | K — Аяқ', '↓ + J — Апперкот | ↓ + K — Шалу', 'L — Блок', 'U — Арн. 1 | I — Арн. 2 | O — X-RAY'],
    needSpec1: 'Арн. 1 үшін энергия жеткіліксіз (25%)!', needSpec2: 'Арн. 2 үшін энергия жеткіліксіз (30%)!',
    needXray: 'X-RAY үшін 100% энергия немесе HP < 30% қажет!',
    frozenMsg: '{name} мұздатылды!', pulledMsg: 'GET OVER HERE! Қарсылас тартылды!',
    practiceHeal: 'Жаттығу: Денсаулық қалпына келді!', finishHint: '💀 FINISH HIM! [Y] басыңыз ({fatality})!',
    matchWinHint: '🏆 Жеңімпаз: {name}!', roundBanner: '{n}-РАУНД', roundFor: 'РАУНД {name} ЕНШІСІНДЕ!',
    winsBanner: '{name} ЖЕҢДІ!', pausedBanner: 'КІДІРІС', vsHint: '{p1} vs {p2}!',
    uppercutBanner: 'TOASTY! АППЕРКОТ!', hitsCombo: '{n} СОҚҚЫ КОМБО!',
    f_scorpion_name: 'Скорпион', f_scorpion_title: 'Тозақ елесі', f_scorpion_s1: 'Кунай гарпуны', f_scorpion_s2: 'Тозақ жалыны', f_scorpion_fat: 'Айдаһар демі',
    f_subzero_name: 'Саб-Зиро', f_subzero_title: 'Лин Куэй шебері', f_subzero_s1: 'Мұз шары', f_subzero_s2: 'Мұз сырғанау', f_subzero_fat: 'Абсолютті Нөл',
    f_raiden_name: 'Райдэн', f_raiden_title: 'Найзағай Құдайы', f_raiden_s1: 'Найзағай соққысы', f_raiden_s2: 'Күн күркіреуі', f_raiden_fat: 'Аспан қаһары',
    f_kitana_name: 'Китана', f_kitana_title: 'Эдения ханшайымы', f_kitana_s1: 'Болат желпуіш', f_kitana_s2: 'Көлеңке соққысы', f_kitana_fat: 'Қылыш құйыны'
  },
  be: {
    subtitle: 'Цень Турніру • macOS 27 Liquid Glass',
    btnRoster: 'Выбар байцоў', btnMoves: 'Прыёмы', pause: 'Паўза', resume: 'Працягнуць', restart: 'Зноў',
    modeLabel: 'Рэжым:', mode1p: '1P vs ШІ', mode2p: '2 Гульцы', modePractice: 'Трэніроўка',
    aiLabel: 'ШІ:', aiEasy: 'Пачатковец', aiNormal: 'Воін', aiHard: 'Майстар (Шао Кан)',
    arenaLabel: 'Арэна:', arenaPit: 'Мост Ямы (The Pit)', arenaTemple: 'Храм Старэйшых Багоў', arenaNether: 'Пекла (Netherrealm)',
    streakLabel: 'Серыя перамог P1:', chooseFighter: 'АБЯРЫ СВАЙГО БАЙЦА',
    chooseSub: 'Клікніце па картцы для выбару P1 і суперніка, затым націсніце «У БОЙ!»',
    pickingP1: 'Абіраем: Гулец 1', pickingP2: 'Абіраем: Супернік', startFight: '🔥 У БОЙ! (FIGHT!)',
    tipHtml: '💡 <strong>Парада:</strong> Зацісніце <kbd>S</kbd> + <kbd>F</kbd> для магутнага Аперкота!',
    movesTitle: '📜 СПІС ПРЫЁМАЎ І КІРАВАННЕ', close: '✕ Закрыць', backToFight: 'Вярнуцца ў бой',
    moveLabel: 'Рух:', readyHint: 'Гатоўнасць да бою! Клавіятура або кнопкі на экране.',
    actPunch: '👊 Рука', actKick: '🦶 Нага', actBlock: '🛡️ Блок', actSpec1: '⚡ Спец 1', actSpec2: '🔥 Спец 2', actXray: '💀 X-RAY / FATALITY',
    spec1Lbl: 'Спец 1:', spec2Lbl: 'Спец 2:', fatalityLbl: 'Fatality:',
    p1KeysTitle: '⌨️ Клавіятура — Гулец 1', p2KeysTitle: '⌨️ Клавіятура — Гулец 2 (2P)',
    specialsTitle: '🔥 Унікальныя Спецпрыёмы і Fatality',
    p1Lines: ['A / D — Улева / Управа', 'W — Скачок | S — Прысяданне', 'F — Удар рукой | G — Нагой', 'S + F — Аперкот | S + G — Падсечка', 'H — Блок (80%)', 'R — Спец 1 (25%) | T — Спец 2 (30%)', 'Y — X-RAY / FATALITY!'],
    p2Lines: ['← / → — Улева / Управа', '↑ — Скачок | ↓ — Прысяданне', 'J — Рука | K — Нага', '↓ + J — Аперкот | ↓ + K — Падсечка', 'L — Блок', 'U — Спец 1 | I — Спец 2 | O — X-RAY'],
    needSpec1: 'Не хапае энергіі для Спецпрыёму 1 (25%)!', needSpec2: 'Не хапае энергіі для Спецпрыёму 2 (30%)!',
    needXray: 'X-RAY патрабуе 100% энергіі або HP < 30%!',
    frozenMsg: '{name} замарожаны!', pulledMsg: 'GET OVER HERE! Супернік прыцягнуты!',
    practiceHeal: 'Трэніроўка: Здароўе адноўлена!', finishHint: '💀 FINISH HIM! Націсніце [Y] ({fatality})!',
    matchWinHint: '🏆 Пераможца матчу: {name}!', roundBanner: 'РАЎНД {n}', roundFor: 'РАЎНД ЗА {name}!',
    winsBanner: '{name} ПЕРАМОГ!', pausedBanner: 'ПАЎЗА', vsHint: '{p1} супраць {p2}!',
    uppercutBanner: 'TOASTY! АПЕРКОТ!', hitsCombo: '{n} УДАРАЎ КОМБА!',
    f_scorpion_name: 'Скарпіён', f_scorpion_title: 'Прывід Пекла', f_scorpion_s1: 'Гарпун Кунай', f_scorpion_s2: 'Пякельны Агонь', f_scorpion_fat: 'Дыханне Цмока',
    f_subzero_name: 'Саб-Зіро', f_subzero_title: 'Грандмайстар Лін Куэй', f_subzero_s1: 'Ледзяны Шар', f_subzero_s2: 'Ледзяны Падкат', f_subzero_fat: 'Абсалютны Нуль',
    f_raiden_name: 'Райдэн', f_raiden_title: 'Бог Грому', f_raiden_s1: 'Разрад Маланкі', f_raiden_s2: 'Палёт Грому', f_raiden_fat: 'Гнеў Нябёсаў',
    f_kitana_name: 'Кітана', f_kitana_title: 'Прынцэса Эдэніі', f_kitana_s1: 'Сталёвы Веер', f_kitana_s2: 'Удар з Ценю', f_kitana_fat: 'Віхор Клінкоў'
  },
  uk: {
    subtitle: 'Тінь Турніру • macOS 27 Liquid Glass',
    btnRoster: 'Вибір бійців', btnMoves: 'Прийоми', pause: 'Пауза', resume: 'Продовжити', restart: 'Заново',
    modeLabel: 'Режим:', mode1p: '1P vs ШІ', mode2p: '2 Гравці', modePractice: 'Тренування',
    aiLabel: 'ШІ:', aiEasy: 'Новачок', aiNormal: 'Воїн', aiHard: 'Майстер (Шао Кан)',
    arenaLabel: 'Арена:', arenaPit: 'Міст Ями (The Pit)', arenaTemple: 'Храм Старших Богів', arenaNether: 'Пекло (Netherrealm)',
    streakLabel: 'Серія перемог P1:', chooseFighter: 'ОБЕРИ СВОГО БІЙЦЯ',
    chooseSub: 'Клікніть на картку для вибору Гравця 1 та суперника, потім натисніть «У БІЙ!»',
    pickingP1: 'Обираємо: Гравець 1', pickingP2: 'Обираємо: Суперник', startFight: '🔥 У БІЙ! (FIGHT!)',
    tipHtml: '💡 <strong>Порада:</strong> Затисніть <kbd>S</kbd> + <kbd>F</kbd> для потужного Аперкоту!',
    movesTitle: '📜 СПИСОК ПРИЙОМІВ ТА КЕРУВАННЯ', close: '✕ Закрити', backToFight: 'Повернутися до бою',
    moveLabel: 'Рух:', readyHint: 'Готовність до бою! Використовуйте клавіші або кнопки на екрані.',
    actPunch: '👊 Рука', actKick: '🦶 Нога', actBlock: '🛡️ Блок', actSpec1: '⚡ Спец 1', actSpec2: '🔥 Спец 2', actXray: '💀 X-RAY / FATALITY',
    spec1Lbl: 'Спец 1:', spec2Lbl: 'Спец 2:', fatalityLbl: 'Fatality:',
    p1KeysTitle: '⌨️ Клавіатура — Гравець 1', p2KeysTitle: '⌨️ Клавіатура — Гравець 2 (2P)',
    specialsTitle: '🔥 Унікальні Спецприйоми та Fatality',
    p1Lines: ['A / D — Вліво / Вправо', 'W — Стрибок | S — Присід', 'F — Удар рукою | G — Ногою', 'S + F — Аперкот | S + G — Підсічка', 'H — Блок (80%)', 'R — Спец 1 (25%) | T — Спец 2 (30%)', 'Y — X-RAY / FATALITY!'],
    p2Lines: ['← / → — Вліво / Вправо', '↑ — Стрибок | ↓ — Присід', 'J — Рука | K — Нога', '↓ + J — Аперкот | ↓ + K — Підсічка', 'L — Блок', 'U — Спец 1 | I — Спец 2 | O — X-RAY'],
    needSpec1: 'Недостатньо енергії для Спецприйому 1 (25%)!', needSpec2: 'Недостатньо енергії для Спецприйому 2 (30%)!',
    needXray: 'X-RAY потребує 100% енергії або HP < 30%!',
    frozenMsg: '{name} заморожений!', pulledMsg: 'GET OVER HERE! Суперника притягнуто!',
    practiceHeal: 'Тренування: Здоровʼя відновлено!', finishHint: '💀 FINISH HIM! Натисніть [Y] ({fatality})!',
    matchWinHint: '🏆 Переможець матчу: {name}!', roundBanner: 'РАУНД {n}', roundFor: 'РАУНД ЗА {name}!',
    winsBanner: '{name} ПЕРЕМІГ!', pausedBanner: 'ПАУЗА', vsHint: '{p1} проти {p2}!',
    uppercutBanner: 'TOASTY! АПЕРКОТ!', hitsCombo: '{n} УДАРІВ КОМБО!',
    f_scorpion_name: 'Скорпіон', f_scorpion_title: 'Привид Пекла', f_scorpion_s1: 'Гарпун Кунай', f_scorpion_s2: 'Пекельне Полумʼя', f_scorpion_fat: 'Подих Дракона',
    f_subzero_name: 'Саб-Зіро', f_subzero_title: 'Грандмайстер Лін Куей', f_subzero_s1: 'Крижана Куля', f_subzero_s2: 'Крижаний Підкат', f_subzero_fat: 'Абсолютний Нуль',
    f_raiden_name: 'Райден', f_raiden_title: 'Бог Грому', f_raiden_s1: 'Розряд Блискавки', f_raiden_s2: 'Політ Грому', f_raiden_fat: 'Гнів Небес',
    f_kitana_name: 'Кітана', f_kitana_title: 'Принцеса Еденії', f_kitana_s1: 'Сталеве Віяло', f_kitana_s2: 'Удар з Тіні', f_kitana_fat: 'Вихор Клинків'
  },
  uz: {
    subtitle: 'Soya Turniri • macOS 27 Liquid Glass',
    btnRoster: 'Jangchilar', btnMoves: 'Usullar', pause: 'Pauza', resume: 'Davom etish', restart: 'Qayta',
    modeLabel: 'Rejim:', mode1p: '1P vs SI', mode2p: '2 Oʻyinchi', modePractice: 'Mashq',
    aiLabel: 'SI:', aiEasy: 'Yangi', aiNormal: 'Jangchi', aiHard: 'Usta (Shao Kan)',
    arenaLabel: 'Arena:', arenaPit: 'Chuqur koʻprigi (The Pit)', arenaTemple: 'Qadimgi Xudolar ibodatxonasi', arenaNether: 'Doʻzax (Netherrealm)',
    streakLabel: 'P1 gʻalabalar:', chooseFighter: 'JANGCHINI TANLANG',
    chooseSub: '1P va raqibni tanlash uchun kartani bosing, soʻng «JANGGA!» tugmasini bosing',
    pickingP1: 'Tanlash: Oʻyinchi 1', pickingP2: 'Tanlash: Raqib', startFight: '🔥 JANGGA! (FIGHT!)',
    tipHtml: '💡 <strong>Maslahat:</strong> Kuchli Apperkot uchun <kbd>S</kbd> + <kbd>F</kbd> bosing!',
    movesTitle: '📜 USULLAR VA BOSHQARUV', close: '✕ Yopish', backToFight: 'Jangga qaytish',
    moveLabel: 'Harakat:', readyHint: 'Jangga tayyor! Klaviatura yoki ekran tugmalaridan foydalaning.',
    actPunch: '👊 Musht', actKick: '🦶 Tepki', actBlock: '🛡️ Blok', actSpec1: '⚡ Maxsus 1', actSpec2: '🔥 Maxsus 2', actXray: '💀 X-RAY / FATALITY',
    spec1Lbl: 'Maxsus 1:', spec2Lbl: 'Maxsus 2:', fatalityLbl: 'Fatality:',
    p1KeysTitle: '⌨️ Klaviatura — Oʻyinchi 1', p2KeysTitle: '⌨️ Klaviatura — Oʻyinchi 2 (2P)',
    specialsTitle: '🔥 Maxsus Usullar va Fatality',
    p1Lines: ['A / D — Chapga / Oʻngga', 'W — Sakrash | S — Oʻtirish', 'F — Musht | G — Tepki', 'S + F — Apperkot | S + G — Chalish', 'H — Blok (80%)', 'R — Maxsus 1 (25%) | T — Maxsus 2 (30%)', 'Y — X-RAY / FATALITY!'],
    p2Lines: ['← / → — Chapga / Oʻngga', '↑ — Sakrash | ↓ — Oʻtirish', 'J — Musht | K — Tepki', '↓ + J — Apperkot | ↓ + K — Chalish', 'L — Blok', 'U — Maxsus 1 | I — Maxsus 2 | O — X-RAY'],
    needSpec1: 'Maxsus 1 uchun energiya yetarli emas (25%)!', needSpec2: 'Maxsus 2 uchun energiya yetarli emas (30%)!',
    needXray: 'X-RAY uchun 100% energiya yoki HP < 30% kerak!',
    frozenMsg: '{name} muzlatildi!', pulledMsg: 'GET OVER HERE! Raqib tortildi!',
    practiceHeal: 'Mashq: Sogʻliq tiklandi!', finishHint: '💀 FINISH HIM! [Y] bosing ({fatality})!',
    matchWinHint: '🏆 Gʻolib: {name}!', roundBanner: '{n}-RAUND', roundFor: 'RAUND {name} UCHUN!',
    winsBanner: '{name} YUTDI!', pausedBanner: 'PAUZA', vsHint: '{p1} va {p2}!',
    uppercutBanner: 'TOASTY! APPERKOT!', hitsCombo: '{n} ZARBA KOMBO!',
    f_scorpion_name: 'Skorpion', f_scorpion_title: 'Doʻzax sharpasi', f_scorpion_s1: 'Kunay nayzasi', f_scorpion_s2: 'Doʻzax alangasi', f_scorpion_fat: 'Ajdar nafasi',
    f_subzero_name: 'Sab-Ziro', f_subzero_title: 'Lin Kuey ustasi', f_subzero_s1: 'Muz shari', f_subzero_s2: 'Muz sirpanish', f_subzero_fat: 'Mutlaq Nol',
    f_raiden_name: 'Rayden', f_raiden_title: 'Momaqaldiroq Xudosi', f_raiden_s1: 'Chaqmoq', f_raiden_s2: 'Momaqaldiroq parvozi', f_raiden_fat: 'Osmon gʻazabi',
    f_kitana_name: 'Kitana', f_kitana_title: 'Edeniya malikasi', f_kitana_s1: 'Poʻlat yelpigʻich', f_kitana_s2: 'Soya zarbasi', f_kitana_fat: 'Tigʻlar girdobi'
  }
};

let currentLang = localStorage.getItem('mk_lang') || 'ru';
if (!I18N[currentLang]) currentLang = 'ru';

function t(key, vars = {}) {
  let str = (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || key;
  if (typeof str === 'string') {
    Object.entries(vars).forEach(([k, v]) => { str = str.replaceAll(`{${k}}`, v); });
  }
  return str;
}

const FIGHTERS = {
  scorpion: {
    id: 'scorpion', name: 'SCORPION',
    primary: '#f59e0b', secondary: '#b45309', glow: '#ef4444', skin: '#eab676',
    speed: 5.4, power: 1.05, quote: 'GET OVER HERE!'
  },
  subzero: {
    id: 'subzero', name: 'SUB-ZERO',
    primary: '#06b6d4', secondary: '#1d4ed8', glow: '#67e8f9', skin: '#e5b887',
    speed: 5.2, power: 1.0, quote: 'FEEL THE CHILL OF DESPAIR!'
  },
  raiden: {
    id: 'raiden', name: 'RAIDEN',
    primary: '#3b82f6', secondary: '#f8fafc', glow: '#93c5fd', skin: '#f1c27d',
    speed: 5.3, power: 1.05, quote: 'THUNDER TAKE YOU!'
  },
  kitana: {
    id: 'kitana', name: 'KITANA',
    primary: '#d946ef', secondary: '#6b21a8', glow: '#f0abfc', skin: '#ecc19c',
    speed: 5.9, power: 0.98, quote: 'YOU WILL LEARN RESPECT!'
  }
};

function fName(id) { return t(`f_${id}_name`); }
function fTitle(id) { return t(`f_${id}_title`); }
function fSpec1(id) { return t(`f_${id}_s1`); }
function fSpec2(id) { return t(`f_${id}_s2`); }
function fFatality(id) { return t(`f_${id}_fat`); }

// --- SOUND SYNTHESIZER (WEB AUDIO API) ---
class SoundEngine {
  constructor() { this.ctx = null; this.muted = false; }
  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  }
  play(type) {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    if (type === 'hit') {
      const osc = this.ctx.createOscillator(), gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(160, now);
      osc.frequency.exponentialRampToValueAtTime(42, now + 0.11);
      gain.gain.setValueAtTime(0.35, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.11);
      osc.connect(gain); gain.connect(this.ctx.destination);
      osc.start(now); osc.stop(now + 0.12);
    } else if (type === 'heavy') {
      const osc = this.ctx.createOscillator(), gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(120, now);
      osc.frequency.exponentialRampToValueAtTime(28, now + 0.24);
      gain.gain.setValueAtTime(0.45, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
      osc.connect(gain); gain.connect(this.ctx.destination);
      osc.start(now); osc.stop(now + 0.26);
    } else if (type === 'block') {
      const osc = this.ctx.createOscillator(), gain = this.ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(240, now + 0.07);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.08);
      osc.connect(gain); gain.connect(this.ctx.destination);
      osc.start(now); osc.stop(now + 0.08);
    } else if (type === 'special') {
      const osc = this.ctx.createOscillator(), gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(280, now);
      osc.frequency.linearRampToValueAtTime(680, now + 0.12);
      osc.frequency.exponentialRampToValueAtTime(190, now + 0.28);
      gain.gain.setValueAtTime(0.28, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.29);
      osc.connect(gain); gain.connect(this.ctx.destination);
      osc.start(now); osc.stop(now + 0.3);
    } else if (type === 'gong') {
      [110, 165, 220, 277].forEach((freq, idx) => {
        const osc = this.ctx.createOscillator(), gain = this.ctx.createGain();
        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.18 / (idx + 1), now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.9);
        osc.connect(gain); gain.connect(this.ctx.destination);
        osc.start(now); osc.stop(now + 0.92);
      });
    } else if (type === 'fatality') {
      [98, 92.5, 82.4].forEach((freq, idx) => {
        const osc = this.ctx.createOscillator(), gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, now + idx * 0.22);
        gain.gain.setValueAtTime(0.25, now + idx * 0.22);
        gain.gain.exponentialRampToValueAtTime(0.008, now + idx * 0.22 + 0.55);
        osc.connect(gain); gain.connect(this.ctx.destination);
        osc.start(now + idx * 0.22); osc.stop(now + idx * 0.22 + 0.56);
      });
    }
  }
}

const sfx = new SoundEngine();

// --- GLOBAL STATE ---
const W = 960, H = 540, GROUND_Y = 455;
let canvas, ctx;
let gameMode = '1p';
let aiDifficulty = 'normal';
let currentArena = 'pit';
let choosingSlot = 'p1';
let selectedP1 = 'scorpion';
let selectedP2 = 'subzero';
let winStreak = 0;

let gameState = 'menu';
let roundNumber = 1;
let roundTimer = 99;
let lastTimerTick = 0;
let stateTimer = 0;
let screenShake = 0;
let slowMoFactor = 1;
let xrayFlash = 0;
let fatalityText = '';

let bannerMain = '';
let bannerColor = '#f59e0b';
let bannerTimer = 0;

const keys = {};
const touchActions = { left: false, right: false, up: false, down: false, block: false };
let particles = [], projectiles = [], hazards = [];
const torches = [180, 480, 780];

class Fighter {
  constructor(config, isP1) {
    this.cfg = config;
    this.isP1 = isP1;
    this.roundsWon = 0;
    this.resetForRound();
  }
  resetForRound() {
    this.x = this.isP1 ? 240 : 720;
    this.y = GROUND_Y;
    this.vx = 0; this.vy = 0;
    this.facing = this.isP1 ? 1 : -1;
    this.hp = 100; this.displayHp = 100;
    this.energy = gameMode === 'practice' ? 100 : 25;
    this.state = 'idle';
    this.stateTicks = 0;
    this.attackType = null;
    this.attackHasHit = false;
    this.comboCount = 0; this.comboTimer = 0;
    this.frozenTicks = 0;
    this.blocking = false; this.crouching = false;
    this.animPhase = Math.random() * 10;
  }
  canAct() {
    return ['idle', 'walk', 'crouch', 'jump'].includes(this.state) && this.frozenTicks <= 0;
  }
  startAttack(type, opponent) {
    if (!this.canAct()) return;
    if (type === 'spec1') {
      if (this.energy < 25) { setHint(t('needSpec1')); return; }
      this.energy = Math.max(0, this.energy - 25);
    } else if (type === 'spec2') {
      if (this.energy < 30) { setHint(t('needSpec2')); return; }
      this.energy = Math.max(0, this.energy - 30);
    } else if (type === 'xray') {
      if (gameState === 'finish_him' && opponent.state === 'dizzy') {
        triggerFatality(this, opponent);
        return;
      }
      if (this.energy < 100 && this.hp > 30) { setHint(t('needXray')); return; }
      this.energy = 0;
      xrayFlash = 18;
      slowMoFactor = 0.35;
      setTimeout(() => { slowMoFactor = 1; }, 650);
    }
    this.state = 'attack';
    this.attackType = type;
    this.stateTicks = 0;
    this.attackHasHit = false;

    if (type === 'punch' || type === 'kick') sfx.play('hit');
    else if (type === 'uppercut' || type === 'sweep' || type === 'xray') sfx.play('heavy');
    else sfx.play('special');

    if (type === 'spec1') spawnSpecial1(this, opponent);
    else if (type === 'spec2') spawnSpecial2(this, opponent);
  }
  update(opponent) {
    this.animPhase += 0.14;
    if (this.displayHp > this.hp) this.displayHp = Math.max(this.hp, this.displayHp - 0.6);
    if (gameMode === 'practice') {
      this.energy = 100;
      if (this.hp < 100 && this.state === 'idle') this.hp = Math.min(100, this.hp + 0.4);
    } else {
      this.energy = Math.min(100, this.energy + 0.045);
    }
    if (this.comboTimer > 0 && --this.comboTimer === 0) this.comboCount = 0;

    if (this.frozenTicks > 0) {
      this.frozenTicks--;
      this.vx = 0;
      if (this.frozenTicks === 0 && this.state === 'frozen') this.state = 'idle';
      return;
    }

    if (this.y < GROUND_Y || this.vy < 0) {
      this.y += this.vy;
      this.vy += 0.85;
      if (this.y >= GROUND_Y) {
        this.y = GROUND_Y; this.vy = 0;
        if (this.state === 'jump') this.state = 'idle';
      }
    }

    this.stateTicks++;
    if (this.state === 'hit') {
      this.vx *= 0.82;
      if (this.stateTicks > 16) this.state = 'idle';
    } else if (this.state === 'knockdown') {
      this.vx *= 0.86;
      if (this.stateTicks > 42) {
        this.state = (this.hp <= 0 && gameState !== 'finish_him') ? 'dead' : 'idle';
      }
    } else if (this.state === 'dizzy') {
      this.vx = 0;
    } else if (this.state === 'attack') {
      const durations = { punch: 16, kick: 22, uppercut: 28, sweep: 24, spec1: 26, spec2: 28, xray: 34 };
      const maxTicks = durations[this.attackType] || 20;
      if (this.attackType === 'spec2' && (this.cfg.id === 'subzero' || this.cfg.id === 'raiden')) {
        this.vx = this.facing * 11.5;
      } else if (this.attackType === 'xray') {
        this.vx = this.stateTicks < 12 ? this.facing * 8 : 0;
      } else {
        this.vx *= 0.7;
      }
      if (!this.attackHasHit && this.stateTicks >= 6 && this.stateTicks <= maxTicks - 6 && this.attackType !== 'spec1') {
        checkMeleeHit(this, opponent);
      }
      if (this.stateTicks >= maxTicks) {
        this.state = this.y < GROUND_Y ? 'jump' : 'idle';
        this.attackType = null; this.vx = 0;
      }
    }

    this.x = Math.max(48, Math.min(W - 48, this.x + this.vx));
    const dx = opponent.x - this.x;
    if (Math.abs(dx) < 52 && Math.abs(this.y - opponent.y) < 70) {
      const push = (52 - Math.abs(dx)) * 0.5;
      if (dx >= 0) {
        this.x = Math.max(48, this.x - push);
        opponent.x = Math.min(W - 48, opponent.x + push);
      } else {
        this.x = Math.min(W - 48, this.x + push);
        opponent.x = Math.max(48, opponent.x - push);
      }
    }
    if (['idle', 'walk', 'crouch'].includes(this.state)) {
      this.facing = opponent.x >= this.x ? 1 : -1;
    }
  }
}

let p1, p2;

function spawnSpecial1(attacker) {
  const id = attacker.cfg.id;
  const startX = attacker.x + attacker.facing * 42;
  const startY = attacker.y - 72;
  if (id === 'scorpion') {
    projectiles.push({ owner: attacker, type: 'spear', x: startX, y: startY, vx: attacker.facing * 15, radius: 14, damage: 11, color: '#f59e0b', life: 42 });
    showFloatingBanner(attacker.cfg.quote, '#f59e0b', 45);
  } else if (id === 'subzero') {
    projectiles.push({ owner: attacker, type: 'iceball', x: startX, y: startY, vx: attacker.facing * 11.5, radius: 16, damage: 8, color: '#38bdf8', life: 60 });
  } else if (id === 'raiden') {
    projectiles.push({ owner: attacker, type: 'lightning', x: startX, y: startY, vx: attacker.facing * 14, radius: 15, damage: 12, color: '#60a5fa', life: 55 });
  } else if (id === 'kitana') {
    projectiles.push({ owner: attacker, type: 'fan', x: startX, y: startY, vx: attacker.facing * 13.5, radius: 16, damage: 12, color: '#e879f9', angle: 0, life: 58 });
  }
}

function spawnSpecial2(attacker, defender) {
  const id = attacker.cfg.id;
  if (id === 'scorpion') {
    hazards.push({ owner: attacker, type: 'hellfire', x: defender.x, y: GROUND_Y, width: 66, ticks: 0, maxTicks: 34, hasHit: false, damage: 15 });
    spawnParticles(defender.x, GROUND_Y - 20, '#f97316', 22);
  } else if (id === 'kitana') {
    spawnParticles(attacker.x, attacker.y - 60, '#d946ef', 20);
    attacker.x = Math.max(65, Math.min(W - 65, defender.x - attacker.facing * 55));
    attacker.y = GROUND_Y - 95;
    attacker.vy = 4;
    attacker.facing = defender.x >= attacker.x ? 1 : -1;
    spawnParticles(attacker.x, attacker.y - 40, '#f0abfc', 20);
  }
}

function checkMeleeHit(attacker, defender) {
  if (['dead', 'charred', 'shattered'].includes(defender.state)) return;
  const reachMap = { punch: 76, kick: 94, uppercut: 82, sweep: 96, spec2: 88, xray: 105 };
  const reach = reachMap[attacker.attackType] || 80;
  const dx = (defender.x - attacker.x) * attacker.facing;
  const dy = Math.abs(defender.y - attacker.y);
  if (dx >= -15 && dx <= reach && dy < 88) {
    attacker.attackHasHit = true;
    const dmgMap = { punch: 6, kick: 9, uppercut: 14, sweep: 10, spec2: 14, xray: 28 };
    const baseDmg = (dmgMap[attacker.attackType] || 8) * attacker.cfg.power;
    const knockup = attacker.attackType === 'uppercut' || attacker.attackType === 'xray';
    const knockdown = attacker.attackType === 'sweep' || attacker.attackType === 'spec2' || knockup;
    applyDamage(attacker, defender, baseDmg, { knockdown, knockup, isXray: attacker.attackType === 'xray' });
    if (attacker.attackType === 'uppercut' && !defender.blocking) showFloatingBanner(t('uppercutBanner'), '#f59e0b', 45);
    else if (attacker.attackType === 'xray' && !defender.blocking) showFloatingBanner('💀 X-RAY CRUSH! 💀', '#ef4444', 55);
  }
}

function applyDamage(attacker, defender, amount, opts = {}) {
  if (gameState !== 'fight' && gameState !== 'finish_him') return;
  if (gameState === 'finish_him') {
    defender.hp = 0; defender.state = 'dead';
    spawnParticles(defender.x, defender.y - 65, '#dc2626', 30);
    endRound(attacker);
    return;
  }
  const isBlocked = defender.blocking && !opts.unblockable;
  const finalDmg = isBlocked ? Math.max(1, amount * 0.2) : amount;
  defender.hp = Math.max(0, defender.hp - finalDmg);
  attacker.energy = Math.min(100, attacker.energy + (isBlocked ? 4 : 9));
  defender.energy = Math.min(100, defender.energy + 6);

  if (isBlocked) {
    sfx.play('block');
    defender.vx = attacker.facing * 4.5;
    spawnParticles(defender.x, defender.y - 70, '#cbd5e1', 10);
  } else {
    sfx.play(opts.knockup || opts.isXray ? 'heavy' : 'hit');
    attacker.comboCount++; attacker.comboTimer = 55;
    screenShake = opts.isXray ? 16 : (opts.knockdown ? 9 : 4);
    spawnParticles(defender.x, defender.y - 75, '#dc2626', opts.isXray ? 35 : 16);

    if (opts.freeze) {
      defender.frozenTicks = 95; defender.state = 'frozen';
      spawnParticles(defender.x, defender.y - 60, '#38bdf8', 24);
      setHint(t('frozenMsg', { name: fName(defender.cfg.id) }));
    } else if (opts.pullToAttacker) {
      defender.x = attacker.x + attacker.facing * 62;
      defender.state = 'hit'; defender.stateTicks = -18;
      setHint(t('pulledMsg'));
    } else if (opts.knockup) {
      defender.state = 'knockdown'; defender.stateTicks = 0;
      defender.vy = -12.5; defender.vx = attacker.facing * 6.5;
    } else if (opts.knockdown) {
      defender.state = 'knockdown'; defender.stateTicks = 0;
      defender.vy = -6; defender.vx = attacker.facing * 7.5;
    } else {
      defender.state = 'hit'; defender.stateTicks = 0;
      defender.vx = attacker.facing * 4.5;
    }
  }
  if (defender.hp <= 0) handleHealthZero(attacker, defender);
}

function handleHealthZero(winner, loser) {
  if (gameMode === 'practice') {
    loser.hp = 100;
    setHint(t('practiceHeal'));
    return;
  }
  if (winner.roundsWon + 1 >= 2 && gameState === 'fight') {
    gameState = 'finish_him'; stateTimer = 330;
    loser.hp = 1; loser.state = 'dizzy'; loser.frozenTicks = 0;
    sfx.play('fatality');
    showFloatingBanner('FINISH HIM!', '#dc2626', 180);
    setHint(t('finishHint', { fatality: fFatality(winner.cfg.id) }));
  } else {
    loser.state = 'dead';
    endRound(winner);
  }
}

function triggerFatality(winner, loser) {
  gameState = 'fatality_anim'; stateTimer = 170; screenShake = 22;
  sfx.play('fatality');
  fatalityText = `FATALITY! ${fFatality(winner.cfg.id)}`;
  showFloatingBanner('FATALITY!', '#dc2626', 165);
  if (winner.cfg.id === 'scorpion' || winner.cfg.id === 'raiden') {
    loser.state = 'charred';
    spawnParticles(loser.x, loser.y - 60, '#f97316', 55);
    spawnParticles(loser.x, loser.y - 90, '#ef4444', 40);
  } else {
    loser.state = 'shattered';
    spawnParticles(loser.x, loser.y - 60, winner.cfg.id === 'subzero' ? '#38bdf8' : '#e879f9', 55);
    spawnParticles(loser.x, loser.y - 60, '#dc2626', 35);
  }
  loser.hp = 0;
}

function endRound(winner) {
  winner.roundsWon++;
  winner.state = 'victory';
  if (winner.roundsWon >= 2) {
    gameState = 'match_over'; stateTimer = 180;
    if (winner.isP1) {
      winStreak++;
      document.getElementById('streakCount').textContent = String(winStreak);
    } else if (gameMode === '1p') {
      winStreak = 0;
      document.getElementById('streakCount').textContent = '0';
    }
    showFloatingBanner(t('winsBanner', { name: winner.cfg.name }), winner.cfg.primary, 180);
    setHint(t('matchWinHint', { name: fName(winner.cfg.id) }));
  } else {
    gameState = 'round_over'; stateTimer = 120;
    showFloatingBanner(t('roundFor', { name: winner.cfg.name }), winner.cfg.primary, 110);
  }
}

function updateAI(ai, target) {
  if ((gameState !== 'fight' && gameState !== 'finish_him') || !ai.canAct()) return;
  const dx = Math.abs(target.x - ai.x);
  const diffParams = {
    easy: { aggro: 0.025, specialRate: 0.008, blockRate: 0.15 },
    normal: { aggro: 0.055, specialRate: 0.02, blockRate: 0.38 },
    hard: { aggro: 0.095, specialRate: 0.038, blockRate: 0.68 }
  }[aiDifficulty] || { aggro: 0.055, specialRate: 0.02, blockRate: 0.38 };

  if (target.state === 'attack' && dx < 120 && Math.random() < diffParams.blockRate) {
    ai.blocking = true; ai.vx = 0; return;
  }
  ai.blocking = false;

  if (gameState === 'finish_him' && target.state === 'dizzy') {
    if (dx > 90) { ai.vx = ai.facing * ai.cfg.speed; ai.state = 'walk'; }
    else triggerFatality(ai, target);
    return;
  }
  if (dx > 135) {
    if (Math.random() < diffParams.specialRate && ai.energy >= 25) {
      ai.startAttack(Math.random() < 0.65 ? 'spec1' : 'spec2', target);
      return;
    }
    ai.vx = ai.facing * ai.cfg.speed * 0.88; ai.state = 'walk';
  } else {
    ai.vx = 0; ai.state = 'idle';
    if (Math.random() < diffParams.aggro) {
      if (ai.energy >= 100 && Math.random() < 0.35) ai.startAttack('xray', target);
      else {
        const r = Math.random();
        ai.startAttack(r < 0.32 ? 'punch' : r < 0.6 ? 'kick' : r < 0.8 ? 'uppercut' : 'sweep', target);
      }
    }
  }
}

function updatePlayerInput(fighter, opponent, isPlayerOne) {
  if ((gameState !== 'fight' && gameState !== 'finish_him') || !fighter.canAct()) return;
  const left = isPlayerOne ? (keys['KeyA'] || touchActions.left) : keys['ArrowLeft'];
  const right = isPlayerOne ? (keys['KeyD'] || touchActions.right) : keys['ArrowRight'];
  const up = isPlayerOne ? (keys['KeyW'] || touchActions.up) : keys['ArrowUp'];
  const down = isPlayerOne ? (keys['KeyS'] || touchActions.down) : keys['ArrowDown'];
  const block = isPlayerOne ? (keys['KeyH'] || touchActions.block) : (keys['KeyL'] || keys['Numpad3']);

  fighter.blocking = Boolean(block);
  fighter.crouching = Boolean(down) && fighter.y >= GROUND_Y;
  if (fighter.blocking) { fighter.vx = 0; fighter.state = 'idle'; return; }
  if (up && fighter.y >= GROUND_Y) { fighter.vy = -14.5; fighter.state = 'jump'; }
  if (fighter.crouching) { fighter.vx = 0; fighter.state = 'crouch'; }
  else if (left) { fighter.vx = -fighter.cfg.speed; if (fighter.y >= GROUND_Y) fighter.state = 'walk'; }
  else if (right) { fighter.vx = fighter.cfg.speed; if (fighter.y >= GROUND_Y) fighter.state = 'walk'; }
  else { fighter.vx = 0; if (fighter.y >= GROUND_Y) fighter.state = 'idle'; }
}

function triggerActionForPlayer(fighter, opponent, action) {
  if ((gameState !== 'fight' && gameState !== 'finish_him') || !fighter || !fighter.canAct()) return;
  if (action === 'punch') fighter.startAttack(fighter.crouching ? 'uppercut' : 'punch', opponent);
  else if (action === 'kick') fighter.startAttack(fighter.crouching ? 'sweep' : 'kick', opponent);
  else fighter.startAttack(action, opponent);
}

function spawnParticles(x, y, color, count = 12) {
  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2, s = 1.5 + Math.random() * 6.5;
    particles.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 2, size: 3 + Math.random() * 4.5, color, life: 18 + Math.floor(Math.random() * 18), maxLife: 36 });
  }
}
function showFloatingBanner(text, color = '#f59e0b', duration = 65) {
  bannerMain = text; bannerColor = color; bannerTimer = duration;
}
function setHint(text) {
  const el = document.getElementById('combatHintBar');
  if (el) el.textContent = text;
}

function startNewMatch() {
  p1 = new Fighter(FIGHTERS[selectedP1], true);
  p2 = new Fighter(FIGHTERS[selectedP2], false);
  roundNumber = 1; fatalityText = '';
  startRound();
}
function startRound() {
  p1.resetForRound(); p2.resetForRound();
  projectiles = []; hazards = []; particles = [];
  roundTimer = 99; lastTimerTick = performance.now();
  gameState = 'intro'; stateTimer = 75;
  sfx.play('gong');
  showFloatingBanner(t('roundBanner', { n: roundNumber }), '#f59e0b', 55);
  setHint(t('vsHint', { p1: fName(p1.cfg.id), p2: fName(p2.cfg.id) }));
}

function drawArena() {
  if (currentArena === 'pit') {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#070b19'); g.addColorStop(0.55, '#1e1b4b'); g.addColorStop(1, '#09050a');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.fillStyle = 'rgba(254, 243, 199, 0.92)'; ctx.shadowColor = '#fde68a'; ctx.shadowBlur = 45;
    ctx.beginPath(); ctx.arc(W * 0.5, 135, 68, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    ctx.fillStyle = '#0f1021'; ctx.beginPath();
    ctx.moveTo(0, GROUND_Y); ctx.lineTo(140, 290); ctx.lineTo(310, 385); ctx.lineTo(500, 265);
    ctx.lineTo(710, 375); ctx.lineTo(860, 280); ctx.lineTo(W, GROUND_Y); ctx.closePath(); ctx.fill();
  } else if (currentArena === 'temple') {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#041f1e'); g.addColorStop(0.6, '#0f292f'); g.addColorStop(1, '#080c0e');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.strokeStyle = '#10b981'; ctx.lineWidth = 5; ctx.shadowColor = '#10b981'; ctx.shadowBlur = 30;
    ctx.beginPath(); ctx.arc(W * 0.5, 225, 82, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
  } else {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#1f0606'); g.addColorStop(0.65, '#450a0a'); g.addColorStop(1, '#7c2d12');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(249, 115, 22, 0.25)'; ctx.fillRect(0, GROUND_Y - 50, W, 50);
  }
  torches.forEach((tx, idx) => {
    ctx.fillStyle = '#1f2937'; ctx.fillRect(tx - 10, GROUND_Y - 145, 20, 145);
    const flicker = Math.sin(performance.now() * 0.015 + idx) * 5;
    const fc = currentArena === 'temple' ? '#10b981' : '#f97316';
    ctx.save(); ctx.fillStyle = fc; ctx.shadowColor = fc; ctx.shadowBlur = 22;
    ctx.beginPath(); ctx.arc(tx, GROUND_Y - 155, 13 + flicker * 0.3, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  });
  const fg = ctx.createLinearGradient(0, GROUND_Y, 0, H);
  fg.addColorStop(0, '#374151'); fg.addColorStop(0.25, '#1f2937'); fg.addColorStop(1, '#090a0f');
  ctx.fillStyle = fg; ctx.fillRect(0, GROUND_Y, W, H - GROUND_Y);
  ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, GROUND_Y); ctx.lineTo(W, GROUND_Y); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  for (let i = 0; i <= 12; i++) {
    const xT = (W / 12) * i, xB = (xT - W / 2) * 1.35 + W / 2;
    ctx.beginPath(); ctx.moveTo(xT, GROUND_Y); ctx.lineTo(xB, H); ctx.stroke();
  }
}

function drawFighter(f) {
  ctx.save(); ctx.translate(f.x, f.y);
  ctx.fillStyle = 'rgba(0,0,0,0.45)';
  ctx.beginPath(); ctx.ellipse(0, 4, 34, 8, 0, 0, Math.PI * 2); ctx.fill();
  if (f.state === 'charred') {
    ctx.strokeStyle = '#e5e7eb'; ctx.lineWidth = 4; ctx.beginPath();
    ctx.arc(0, -102, 12, 0, Math.PI * 2); ctx.moveTo(0, -90); ctx.lineTo(0, -40);
    ctx.moveTo(-16, -75); ctx.lineTo(16, -75); ctx.moveTo(0, -40); ctx.lineTo(-14, 0);
    ctx.moveTo(0, -40); ctx.lineTo(14, 0); ctx.stroke(); ctx.restore(); return;
  }
  if (f.state === 'shattered') { ctx.restore(); return; }
  ctx.scale(f.facing, 1);
  if (f.state === 'knockdown' || f.state === 'dead') { ctx.translate(0, -18); ctx.rotate(-Math.PI / 2); }
  const isCrouch = f.crouching;
  const bodyTop = isCrouch ? -78 : -114;
  const torsoH = isCrouch ? 38 : 52;
  const walkBob = f.state === 'walk' ? Math.sin(f.animPhase * 2) * 4 : Math.sin(f.animPhase) * 1.5;

  if (f.frozenTicks > 0) {
    ctx.fillStyle = 'rgba(56,189,248,0.42)'; ctx.strokeStyle = '#bae6fd'; ctx.lineWidth = 2;
    ctx.fillRect(-30, bodyTop - 22, 60, -bodyTop + 22); ctx.strokeRect(-30, bodyTop - 22, 60, -bodyTop + 22);
  }
  const legSwing = f.state === 'walk' ? Math.sin(f.animPhase * 2) * 14 : 0;
  ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 13; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-8, bodyTop + torsoH); ctx.lineTo(-12 - legSwing, 0); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(8, bodyTop + torsoH);
  if (f.state === 'attack' && (f.attackType === 'kick' || f.attackType === 'sweep')) {
    ctx.lineTo(54, f.attackType === 'sweep' ? -8 : -64);
  } else ctx.lineTo(14 + legSwing, 0);
  ctx.stroke();

  ctx.strokeStyle = f.cfg.primary; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(10, -24); ctx.lineTo(14 + legSwing, -4); ctx.stroke();
  ctx.fillStyle = '#111827'; ctx.fillRect(-19, bodyTop + walkBob, 38, torsoH);
  ctx.fillStyle = f.cfg.primary; ctx.beginPath();
  ctx.moveTo(-21, bodyTop + walkBob); ctx.lineTo(21, bodyTop + walkBob);
  ctx.lineTo(9, bodyTop + torsoH + walkBob); ctx.lineTo(-9, bodyTop + torsoH + walkBob); ctx.closePath(); ctx.fill();
  ctx.fillStyle = f.cfg.secondary; ctx.fillRect(-20, bodyTop + torsoH - 9 + walkBob, 40, 8);

  const headY = bodyTop - 16 + walkBob;
  ctx.fillStyle = f.cfg.skin; ctx.beginPath(); ctx.arc(0, headY, 15, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = f.cfg.primary; ctx.beginPath(); ctx.arc(0, headY, 15.5, Math.PI, Math.PI * 2); ctx.fill();
  ctx.fillRect(-15, headY, 30, 11);
  ctx.fillStyle = '#fff'; ctx.fillRect(3, headY - 4, 7, 3);

  if (f.cfg.id === 'raiden') {
    ctx.fillStyle = '#fde68a'; ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-28, headY - 6); ctx.lineTo(0, headY - 25); ctx.lineTo(28, headY - 6);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  ctx.strokeStyle = f.cfg.skin; ctx.lineWidth = 11; ctx.beginPath();
  const sy = bodyTop + 10 + walkBob; ctx.moveTo(6, sy);
  if (f.blocking) ctx.lineTo(18, sy - 18);
  else if (f.state === 'attack' && f.attackType === 'punch') ctx.lineTo(52, sy - 2);
  else if (f.state === 'attack' && f.attackType === 'uppercut') ctx.lineTo(38, sy - 48);
  else if (f.state === 'attack' && f.attackType === 'xray') ctx.lineTo(58, sy - 10);
  else ctx.lineTo(22, sy + 12);
  ctx.stroke();

  if (f.state === 'dizzy') {
    for (let i = 0; i < 3; i++) {
      const a = f.animPhase * 2 + (i * Math.PI * 2) / 3;
      ctx.fillStyle = '#fbbf24'; ctx.beginPath();
      ctx.arc(Math.cos(a) * 22, headY - 24 + Math.sin(a) * 6, 4, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.restore();
}

function drawProjectilesAndHazards() {
  for (let i = projectiles.length - 1; i >= 0; i--) {
    const pr = projectiles[i]; pr.x += pr.vx; pr.life--;
    ctx.save();
    if (pr.type === 'spear') {
      ctx.strokeStyle = '#d97706'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(pr.owner.x, pr.owner.y - 72); ctx.lineTo(pr.x, pr.y); ctx.stroke();
      ctx.fillStyle = '#fef08a'; ctx.beginPath();
      ctx.moveTo(pr.x + (pr.vx > 0 ? 14 : -14), pr.y); ctx.lineTo(pr.x, pr.y - 7); ctx.lineTo(pr.x, pr.y + 7); ctx.closePath(); ctx.fill();
    } else if (pr.type === 'iceball') {
      ctx.fillStyle = '#38bdf8'; ctx.shadowColor = '#7dd3fc'; ctx.shadowBlur = 18;
      ctx.beginPath(); ctx.arc(pr.x, pr.y, pr.radius, 0, Math.PI * 2); ctx.fill();
    } else if (pr.type === 'lightning') {
      ctx.strokeStyle = '#93c5fd'; ctx.lineWidth = 4; ctx.shadowColor = '#3b82f6'; ctx.shadowBlur = 16;
      ctx.beginPath(); ctx.moveTo(pr.x - 18, pr.y - 6); ctx.lineTo(pr.x, pr.y + 7); ctx.lineTo(pr.x + 18, pr.y - 4); ctx.stroke();
    } else if (pr.type === 'fan') {
      pr.angle += 0.35; ctx.translate(pr.x, pr.y); ctx.rotate(pr.angle);
      ctx.fillStyle = '#f0abfc'; ctx.strokeStyle = '#d946ef'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(0, 0, pr.radius, 0, Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    ctx.restore();
    const target = pr.owner.isP1 ? p2 : p1;
    if (Math.abs(pr.x - target.x) < 36 && Math.abs(pr.y - (target.y - 65)) < 65) {
      applyDamage(pr.owner, target, pr.damage, { freeze: pr.type === 'iceball', pullToAttacker: pr.type === 'spear' });
      projectiles.splice(i, 1); continue;
    }
    if (pr.life <= 0 || pr.x < 0 || pr.x > W) projectiles.splice(i, 1);
  }
  for (let i = hazards.length - 1; i >= 0; i--) {
    const hz = hazards[i]; hz.ticks++;
    const target = hz.owner.isP1 ? p2 : p1;
    ctx.save();
    const g = ctx.createLinearGradient(hz.x, GROUND_Y - 190, hz.x, GROUND_Y);
    g.addColorStop(0, 'rgba(239,68,68,0)'); g.addColorStop(0.5, 'rgba(249,115,22,0.75)'); g.addColorStop(1, 'rgba(254,240,138,0.95)');
    ctx.fillStyle = g; ctx.fillRect(hz.x - hz.width / 2, GROUND_Y - 180, hz.width, 180); ctx.restore();
    if (!hz.hasHit && hz.ticks > 8 && Math.abs(target.x - hz.x) < hz.width * 0.65 && target.y > GROUND_Y - 60) {
      hz.hasHit = true; applyDamage(hz.owner, target, hz.damage, { knockup: true });
    }
    if (hz.ticks >= hz.maxTicks) hazards.splice(i, 1);
  }
  for (let i = particles.length - 1; i >= 0; i--) {
    const pt = particles[i]; pt.x += pt.vx; pt.y += pt.vy; pt.vy += 0.28; pt.life--;
    ctx.fillStyle = pt.color; ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
    ctx.fillRect(pt.x, pt.y, pt.size, pt.size); ctx.globalAlpha = 1;
    if (pt.life <= 0) particles.splice(i, 1);
  }
}

function drawHUD() {
  const pad = 28, barW = 365, barH = 24, topY = 22;
  ctx.fillStyle = 'rgba(15, 23, 42, 0.82)'; ctx.strokeStyle = 'rgba(245, 158, 11, 0.85)'; ctx.lineWidth = 2;
  ctx.fillRect(pad, topY, barW, barH);
  ctx.fillStyle = '#b91c1c'; ctx.fillRect(pad + 2, topY + 2, ((barW - 4) * p1.displayHp) / 100, barH - 4);
  const p1G = ctx.createLinearGradient(pad, topY, pad + barW, topY);
  p1G.addColorStop(0, '#16a34a'); p1G.addColorStop(0.5, '#eab308'); p1G.addColorStop(1, '#ef4444');
  ctx.fillStyle = p1G; ctx.fillRect(pad + 2, topY + 2, ((barW - 4) * p1.hp) / 100, barH - 4);
  ctx.strokeRect(pad, topY, barW, barH);

  const p2X = W - pad - barW;
  ctx.fillStyle = 'rgba(15, 23, 42, 0.82)'; ctx.fillRect(p2X, topY, barW, barH);
  const p2TW = ((barW - 4) * p2.displayHp) / 100;
  ctx.fillStyle = '#b91c1c'; ctx.fillRect(p2X + barW - 2 - p2TW, topY + 2, p2TW, barH - 4);
  const p2W = ((barW - 4) * p2.hp) / 100;
  const p2G = ctx.createLinearGradient(p2X, topY, p2X + barW, topY);
  p2G.addColorStop(0, '#ef4444'); p2G.addColorStop(0.5, '#eab308'); p2G.addColorStop(1, '#16a34a');
  ctx.fillStyle = p2G; ctx.fillRect(p2X + barW - 2 - p2W, topY + 2, p2W, barH - 4);
  ctx.strokeRect(p2X, topY, barW, barH);

  ctx.font = 'bold 15px "Russo One", sans-serif'; ctx.fillStyle = '#fef08a';
  ctx.textAlign = 'left'; ctx.fillText(`${p1.cfg.name} (${fName(p1.cfg.id)})`, pad + 6, topY + 17);
  ctx.textAlign = 'right'; ctx.fillText(`${p2.cfg.name} (${fName(p2.cfg.id)})`, W - pad - 6, topY + 17);

  const eW = 240, eH = 9;
  ctx.fillStyle = '#1e293b'; ctx.fillRect(pad, topY + barH + 6, eW, eH);
  ctx.fillStyle = p1.energy >= 100 ? '#f43f5e' : '#38bdf8';
  ctx.fillRect(pad, topY + barH + 6, (eW * p1.energy) / 100, eH);

  ctx.fillStyle = '#1e293b'; ctx.fillRect(W - pad - eW, topY + barH + 6, eW, eH);
  const p2EW = (eW * p2.energy) / 100;
  ctx.fillStyle = p2.energy >= 100 ? '#f43f5e' : '#38bdf8';
  ctx.fillRect(W - pad - p2EW, topY + barH + 6, p2EW, eH);

  for (let i = 0; i < 2; i++) {
    ctx.fillStyle = i < p1.roundsWon ? '#f59e0b' : '#334155';
    ctx.beginPath(); ctx.arc(pad + eW + 18 + i * 18, topY + barH + 10, 6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = i < p2.roundsWon ? '#f59e0b' : '#334155';
    ctx.beginPath(); ctx.arc(W - pad - eW - 18 - i * 18, topY + barH + 10, 6, 0, Math.PI * 2); ctx.fill();
  }

  ctx.fillStyle = 'rgba(9, 10, 15, 0.88)'; ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 2.5;
  ctx.fillRect(W / 2 - 36, topY - 4, 72, 42); ctx.strokeRect(W / 2 - 36, topY - 4, 72, 42);
  ctx.font = 'bold 26px "Russo One", sans-serif'; ctx.fillStyle = roundTimer <= 10 ? '#ef4444' : '#fbbf24';
  ctx.textAlign = 'center'; ctx.fillText(gameMode === 'practice' ? '∞' : String(roundTimer), W / 2, topY + 27);

  if (p1.comboCount > 1) {
    ctx.font = 'bold 20px "Russo One", sans-serif'; ctx.fillStyle = '#f59e0b'; ctx.textAlign = 'left';
    ctx.fillText(t('hitsCombo', { n: p1.comboCount }), pad, 95);
  }
  if (p2.comboCount > 1) {
    ctx.font = 'bold 20px "Russo One", sans-serif'; ctx.fillStyle = '#ef4444'; ctx.textAlign = 'right';
    ctx.fillText(t('hitsCombo', { n: p2.comboCount }), W - pad, 95);
  }

  if (bannerTimer > 0) {
    bannerTimer--;
    ctx.save(); ctx.font = 'bold 46px "Russo One", sans-serif';
    ctx.fillStyle = bannerColor; ctx.strokeStyle = '#000'; ctx.lineWidth = 6; ctx.textAlign = 'center';
    ctx.shadowColor = bannerColor; ctx.shadowBlur = 24;
    ctx.strokeText(bannerMain, W / 2, H * 0.36); ctx.fillText(bannerMain, W / 2, H * 0.36);
    if (fatalityText && (gameState === 'fatality_anim' || gameState === 'match_over')) {
      ctx.font = 'bold 20px "Inter", sans-serif'; ctx.fillStyle = '#fde68a';
      ctx.fillText(fatalityText, W / 2, H * 0.44);
    }
    ctx.restore();
  }
  if (gameState === 'paused') {
    ctx.fillStyle = 'rgba(0,0,0,0.65)'; ctx.fillRect(0, 0, W, H);
    ctx.font = 'bold 42px "Russo One", sans-serif'; ctx.fillStyle = '#fbbf24';
    ctx.textAlign = 'center'; ctx.fillText(t('pausedBanner'), W / 2, H / 2);
  }
}

function gameLoop(now) {
  requestAnimationFrame(gameLoop);
  if (!ctx || !p1 || !p2) return;
  if (gameState !== 'paused' && gameState !== 'menu') {
    if (gameState === 'intro') {
      stateTimer--;
      if (stateTimer === 25) { showFloatingBanner('FIGHT!', '#ef4444', 45); sfx.play('special'); }
      if (stateTimer <= 0) gameState = 'fight';
    } else if (gameState === 'fight') {
      if (gameMode !== 'practice' && now - lastTimerTick >= 1000) {
        lastTimerTick = now;
        if (roundTimer > 0 && --roundTimer === 0) endRound(p1.hp >= p2.hp ? p1 : p2);
      }
      updatePlayerInput(p1, p2, true);
      if (gameMode === '2p') updatePlayerInput(p2, p1, false);
      else if (gameMode === '1p') updateAI(p2, p1);
    } else if (gameState === 'finish_him') {
      updatePlayerInput(p1, p2, true);
      if (gameMode === '2p') updatePlayerInput(p2, p1, false);
      else if (gameMode === '1p' && p2.roundsWon + 1 >= 2 && p1.state === 'dizzy') updateAI(p2, p1);
      if (--stateTimer <= 0) {
        const w = p1.state === 'dizzy' ? p2 : p1;
        (w === p1 ? p2 : p1).state = 'dead';
        endRound(w);
      }
    } else if (gameState === 'fatality_anim') {
      if (--stateTimer <= 0) endRound(p1.hp > 0 ? p1 : p2);
    } else if (gameState === 'round_over') {
      if (--stateTimer <= 0) { roundNumber++; startRound(); }
    }
    p1.update(p2); p2.update(p1);
  }

  ctx.save();
  if (screenShake > 0) {
    ctx.translate((Math.random() - 0.5) * screenShake, (Math.random() - 0.5) * screenShake);
    screenShake = Math.max(0, screenShake - 1);
  }
  drawArena(); drawProjectilesAndHazards(); drawFighter(p1); drawFighter(p2);
  if (xrayFlash > 0) {
    xrayFlash--;
    ctx.fillStyle = `rgba(220, 38, 38, ${xrayFlash * 0.025})`;
    ctx.fillRect(0, 0, W, H);
  }
  drawHUD(); ctx.restore();
}

function renderRosterCards() {
  const grid = document.getElementById('fighterGrid');
  grid.innerHTML = '';
  Object.values(FIGHTERS).forEach(f => {
    const isP1 = selectedP1 === f.id, isP2 = selectedP2 === f.id;
    const card = document.createElement('div');
    card.className = `fighter-card ${isP1 ? 'selected-p1' : ''} ${isP2 ? 'selected-p2' : ''}`;
    card.innerHTML = `
      <div>
        <div class="fc-top">
          <span class="font-mk fc-name" style="color:${f.primary}">${f.name}</span>
          <div class="fc-badges">
            ${isP1 ? '<span class="fc-badge p1">P1</span>' : ''}
            ${isP2 ? '<span class="fc-badge p2">P2</span>' : ''}
          </div>
        </div>
        <div class="fc-title"><strong>${fName(f.id)}</strong> — <span>${fTitle(f.id)}</span></div>
      </div>
      <div class="fc-emblem-box">
        <div class="fc-emblem font-mk" style="background:${f.secondary};border-color:${f.primary}">${f.name[0]}</div>
      </div>
      <div class="fc-moves">
        <div>⚡ <strong>${t('spec1Lbl')}</strong> ${fSpec1(f.id)}</div>
        <div>🔥 <strong>${t('spec2Lbl')}</strong> ${fSpec2(f.id)}</div>
        <div>💀 <strong>${t('fatalityLbl')}</strong> ${fFatality(f.id)}</div>
      </div>
    `;
    card.addEventListener('click', () => {
      sfx.play('block');
      if (choosingSlot === 'p1') { selectedP1 = f.id; choosingSlot = 'p2'; }
      else { selectedP2 = f.id; choosingSlot = 'p1'; }
      updateSlotLabels();
      renderRosterCards();
    });
    grid.appendChild(card);
  });
}

function renderMovesModal() {
  const content = document.getElementById('movesContent');
  const specials = document.getElementById('movesSpecials');
  content.innerHTML = `
    <div class="moves-card">
      <h3>${t('p1KeysTitle')}</h3>
      <ul>${t('p1Lines').map(l => `<li>${l}</li>`).join('')}</ul>
    </div>
    <div class="moves-card">
      <h3>${t('p2KeysTitle')}</h3>
      <ul>${t('p2Lines').map(l => `<li>${l}</li>`).join('')}</ul>
    </div>
  `;
  specials.innerHTML = `
    <h3>${t('specialsTitle')}</h3>
    <div class="moves-specials-grid">
      ${Object.values(FIGHTERS).map(f =>
        `<div><strong style="color:${f.primary}">${fName(f.id)}:</strong> [R] ${fSpec1(f.id)} • [T] ${fSpec2(f.id)} • [Y] ${fFatality(f.id)}</div>`
      ).join('')}
    </div>
  `;
}

function updateSlotLabels() {
  document.getElementById('lblSelectedP1').textContent = fName(selectedP1);
  document.getElementById('lblSelectedP2').textContent = fName(selectedP2);
  document.getElementById('selectSlotP1').className = `slot-btn ${choosingSlot === 'p1' ? 'active-p1' : ''}`;
  document.getElementById('selectSlotP2').className = `slot-btn ${choosingSlot === 'p2' ? 'active-p2' : ''}`;
}

function applyI18n() {
  document.documentElement.lang = currentLang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.getAttribute('data-i18n');
    if (k === 'pause') el.textContent = gameState === 'paused' ? t('resume') : t('pause');
    else el.textContent = t(k);
  });
  document.getElementById('rosterTip').innerHTML = t('tipHtml');
  const langObj = LANGS.find(l => l.code === currentLang) || LANGS[0];
  document.getElementById('curLangFlag').textContent = langObj.flag;
  document.getElementById('curLangCode').textContent = langObj.badge;
  updateSlotLabels();
  renderRosterCards();
  renderMovesModal();
}

window.onload = () => {
  canvas = document.getElementById('gameCanvas');
  ctx = canvas.getContext('2d');
  canvas.width = W; canvas.height = H;

  // Restore saved theme & accent
  const savedTheme = localStorage.getItem('mk_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  document.getElementById('btnTheme').textContent = savedTheme === 'dark' ? '🌙' : '☀️';

  const savedAccent = localStorage.getItem('mk_accent') || 'amber';
  document.documentElement.setAttribute('data-accent', savedAccent);

  // macOS 27 Language Dropdown
  const langMenu = document.getElementById('langMenu');
  LANGS.forEach(l => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'lang-option' + (l.code === currentLang ? ' active' : '');
    b.innerHTML = `<span>${l.flag} ${l.name}</span><span class="lang-code-badge">${l.badge}</span>`;
    b.onclick = () => {
      currentLang = l.code;
      localStorage.setItem('mk_lang', currentLang);
      langMenu.querySelectorAll('.lang-option').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      langMenu.classList.remove('open');
      applyI18n();
    };
    langMenu.appendChild(b);
  });

  // Accent Swatches
  const accentGrid = document.getElementById('accentGrid');
  ACCENTS.forEach(a => {
    const d = document.createElement('button');
    d.type = 'button';
    d.className = 'accent-dot' + (a.id === savedAccent ? ' active' : '');
    d.style.background = a.color;
    d.onclick = () => {
      document.documentElement.setAttribute('data-accent', a.id);
      localStorage.setItem('mk_accent', a.id);
      accentGrid.querySelectorAll('.accent-dot').forEach(x => x.classList.remove('active'));
      d.classList.add('active');
      document.getElementById('accentMenu').classList.remove('open');
    };
    accentGrid.appendChild(d);
  });

  document.getElementById('btnLang').onclick = e => {
    e.stopPropagation();
    document.getElementById('accentMenu').classList.remove('open');
    langMenu.classList.toggle('open');
  };
  document.getElementById('btnAccent').onclick = e => {
    e.stopPropagation();
    langMenu.classList.remove('open');
    document.getElementById('accentMenu').classList.toggle('open');
  };
  document.addEventListener('click', () => {
    langMenu.classList.remove('open');
    document.getElementById('accentMenu').classList.remove('open');
  });

  document.getElementById('btnTheme').onclick = e => {
    const html = document.documentElement;
    const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('mk_theme', next);
    e.currentTarget.textContent = next === 'dark' ? '🌙' : '☀️';
  };

  applyI18n();
  startNewMatch();
  gameState = 'menu';

  document.getElementById('selectSlotP1').onclick = () => { choosingSlot = 'p1'; updateSlotLabels(); };
  document.getElementById('selectSlotP2').onclick = () => { choosingSlot = 'p2'; updateSlotLabels(); };
  document.getElementById('btnStartFight').onclick = () => {
    document.getElementById('rosterModal').classList.add('hidden');
    startNewMatch();
  };
  document.getElementById('btnRoster').onclick = () => {
    document.getElementById('movesModal').classList.add('hidden');
    const modal = document.getElementById('rosterModal');
    modal.classList.toggle('hidden');
    if (!modal.classList.contains('hidden')) gameState = 'menu';
  };
  document.getElementById('btnMoves').onclick = () => {
    document.getElementById('rosterModal').classList.add('hidden');
    document.getElementById('movesModal').classList.toggle('hidden');
  };
  document.getElementById('btnCloseMoves').onclick = () => document.getElementById('movesModal').classList.add('hidden');
  document.getElementById('btnResumeFromMoves').onclick = () => document.getElementById('movesModal').classList.add('hidden');

  document.getElementById('btnPause').onclick = () => {
    if (gameState === 'paused') {
      gameState = 'fight';
      document.getElementById('pauseIcon').textContent = '⏸';
      document.getElementById('pauseText').textContent = t('pause');
    } else if (gameState === 'fight') {
      gameState = 'paused';
      document.getElementById('pauseIcon').textContent = '▶';
      document.getElementById('pauseText').textContent = t('resume');
    }
  };
  document.getElementById('btnRestart').onclick = () => {
    document.getElementById('rosterModal').classList.add('hidden');
    document.getElementById('movesModal').classList.add('hidden');
    startNewMatch();
  };
  document.getElementById('btnAudio').onclick = e => {
    sfx.muted = !sfx.muted;
    e.currentTarget.classList.toggle('active', !sfx.muted);
    document.getElementById('audioIcon').textContent = sfx.muted ? '🔇' : '🔊';
  };

  const setModeUI = mode => {
    gameMode = mode;
    document.getElementById('mode1P').classList.toggle('active', mode === '1p');
    document.getElementById('mode2P').classList.toggle('active', mode === '2p');
    document.getElementById('modePractice').classList.toggle('active', mode === 'practice');
    document.getElementById('aiDiffWrap').style.display = mode === '1p' ? 'flex' : 'none';
    startNewMatch();
  };
  document.getElementById('mode1P').onclick = () => setModeUI('1p');
  document.getElementById('mode2P').onclick = () => setModeUI('2p');
  document.getElementById('modePractice').onclick = () => setModeUI('practice');
  document.getElementById('aiDifficulty').onchange = e => { aiDifficulty = e.target.value; };
  document.getElementById('arenaSelect').onchange = e => { currentArena = e.target.value; };

  window.addEventListener('keydown', e => {
    keys[e.code] = true;
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
    if (e.repeat) return;
    if (e.code === 'KeyF') triggerActionForPlayer(p1, p2, 'punch');
    if (e.code === 'KeyG') triggerActionForPlayer(p1, p2, 'kick');
    if (e.code === 'KeyR') triggerActionForPlayer(p1, p2, 'spec1');
    if (e.code === 'KeyT') triggerActionForPlayer(p1, p2, 'spec2');
    if (e.code === 'KeyY') triggerActionForPlayer(p1, p2, 'xray');
    if (gameMode === '2p') {
      if (e.code === 'KeyJ' || e.code === 'Numpad1') triggerActionForPlayer(p2, p1, 'punch');
      if (e.code === 'KeyK' || e.code === 'Numpad2') triggerActionForPlayer(p2, p1, 'kick');
      if (e.code === 'KeyU' || e.code === 'Numpad4') triggerActionForPlayer(p2, p1, 'spec1');
      if (e.code === 'KeyI' || e.code === 'Numpad5') triggerActionForPlayer(p2, p1, 'spec2');
      if (e.code === 'KeyO' || e.code === 'Numpad6') triggerActionForPlayer(p2, p1, 'xray');
    }
  });
  window.addEventListener('keyup', e => { keys[e.code] = false; });

  document.querySelectorAll('[data-action]').forEach(btn => {
    const act = btn.getAttribute('data-action');
    const isHold = ['left', 'right', 'up', 'down', 'block'].includes(act);
    const startAct = e => {
      e.preventDefault(); btn.classList.add('pressed');
      if (isHold) touchActions[act] = true;
      else triggerActionForPlayer(p1, p2, act);
    };
    const endAct = e => {
      e.preventDefault(); btn.classList.remove('pressed');
      if (isHold) touchActions[act] = false;
    };
    btn.addEventListener('mousedown', startAct);
    btn.addEventListener('mouseup', endAct);
    btn.addEventListener('mouseleave', endAct);
    btn.addEventListener('touchstart', startAct, { passive: false });
    btn.addEventListener('touchend', endAct, { passive: false });
  });

  requestAnimationFrame(gameLoop);
};
