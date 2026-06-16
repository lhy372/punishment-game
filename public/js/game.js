/**
 * 打脸大作战 - 游戏逻辑
 * 全新动作游戏风格UI
 */

// ========== 游戏配置 ==========
const CONFIG = {
  baseCoinsPerHit: 1,
  critChance: 0.1,
  critMultiplier: 2
};

// ========== 攻击对象数据 ==========
const TARGETS = [
  { id: 'jiangxirong', name: '蒋兴荣', image: '/images/jiangxirong.svg', price: 0 },
  { id: 'target2', name: '神秘人', image: '/images/jiangxirong.svg', price: 500 },
  { id: 'target3', name: 'BOSS', image: '/images/jiangxirong.svg', price: 2000 }
];

// ========== 武器数据 ==========
const WEAPONS = [
  { id: 'fist', name: '拳头', icon: '👊', price: 0, damageBonus: 0, coinsBonus: 0, type: 'sword', rarity: 1 },
  { id: 'sky', name: '天空之刃', icon: '⚔️', price: 150, damageBonus: 3, coinsBonus: 1, type: 'sword', rarity: 4 },
  { id: 'jade', name: '磐岩结绿', icon: '💎', price: 180, damageBonus: 4, coinsBonus: 1, type: 'sword', rarity: 4 },
  { id: 'wolf', name: '狼的末路', icon: '🐺', price: 200, damageBonus: 5, coinsBonus: 2, type: 'claymore', rarity: 4 },
  { id: 'sakura', name: '松籁响起之时', icon: '🎵', price: 500, damageBonus: 12, coinsBonus: 4, type: 'claymore', rarity: 5 },
  { id: 'grass', name: '薙草之稻光', icon: '🌾', price: 100, damageBonus: 3, coinsBonus: 1, type: 'polearm', rarity: 4 },
  { id: 'red', name: '赤沙之杖', icon: '🗡️', price: 350, damageBonus: 8, coinsBonus: 3, type: 'polearm', rarity: 5 },
  { id: 'amos', name: '阿莫斯之弓', icon: '🏹', price: 250, damageBonus: 6, coinsBonus: 2, type: 'bow', rarity: 4 },
  { id: 'polaris', name: '冬极白星', icon: '⭐', price: 450, damageBonus: 10, coinsBonus: 4, type: 'bow', rarity: 5 },
  { id: 'tome', name: '四风原典', icon: '📖', price: 300, damageBonus: 7, coinsBonus: 2, type: 'catalyst', rarity: 4 },
  { id: 'lock', name: '尘世之锁', icon: '🔮', price: 400, damageBonus: 9, coinsBonus: 3, type: 'catalyst', rarity: 5 }
];

// ========== 成就数据 ==========
const ACHIEVEMENTS = [
  { id: 'first_hit', name: '初次出手', desc: '完成第一次打击', icon: '👊', requirement: 1, type: 'hits', reward: 10, rarity: 'normal' },
  { id: 'hit_10', name: '小试牛刀', desc: '累计打击10次', icon: '💪', requirement: 10, type: 'hits', reward: 30, rarity: 'normal' },
  { id: 'hit_50', name: '熟练玩家', desc: '累计打击50次', icon: '🎯', requirement: 50, type: 'hits', reward: 100, rarity: 'normal' },
  { id: 'hit_100', name: '打击达人', desc: '累计打击100次', icon: '🏆', requirement: 100, type: 'hits', reward: 200, rarity: 'rare' },
  { id: 'coins_100', name: '小富翁', desc: '累计获得100金币', icon: '💰', requirement: 100, type: 'coins', reward: 20, rarity: 'normal' },
  { id: 'weapon_3', name: '武器收藏家', desc: '拥有3种武器', icon: '🗡️', requirement: 3, type: 'weapons', reward: 50, rarity: 'rare' },
  { id: 'hit_500', name: '打击大师', desc: '累计打击500次', icon: '👑', requirement: 500, type: 'hits', reward: 500, rarity: 'legendary' },
  { id: 'hit_1000', name: '传奇打击者', desc: '累计打击1000次', icon: '💎', requirement: 1000, type: 'hits', reward: 1000, rarity: 'legendary' },
  { id: 'coins_1000', name: '大富翁', desc: '累计获得1000金币', icon: '🤑', requirement: 1000, type: 'coins', reward: 100, rarity: 'rare' },
  { id: 'weapon_all', name: '军火商', desc: '拥有所有武器', icon: '🏪', requirement: 10, type: 'weapons', reward: 300, rarity: 'legendary' },
  { id: 'stage_6', name: '彻底征服', desc: '让目标进入阶段6', icon: '😤', requirement: 6, type: 'stage', reward: 100, rarity: 'legendary' }
];

// ========== 阶段台词 ==========
const stageTexts = {
  1: ['你敢打我！', '来啊！', '不怕死的就来！'],
  2: ['你再打一个试试！', '有种别停！', '打我有种就来！'],
  3: ['我错了，别打了', '饶了我吧', '求你了...'],
  4: ['我有罪，我该死，我不该发火', '我真的知道错了', '再也不敢了'],
  5: ['啊 啊 啊，我该死啊！', '救命！', '求求你放过我！'],
  6: ['我彻底认错！再也不敢嚣张了！求放过！', '投降了！', '你是老大！']
};

// ========== 游戏状态 ==========
const gameState = {
  myId: null,
  myName: null,
  myCount: 0,
  myStage: 1,
  users: [],
  totalPunishments: 0,
  isConnected: false,
  coins: 0,
  totalCoinsEarned: 0,
  currentWeapon: WEAPONS[0],
  ownedWeapons: ['fist'],
  unlockedAchievements: [],
  claimedAchievements: [],
  currentAttackMode: 'punch',
  attackModeDamage: { punch: 1, kick: 2, slap: 3, hammer: 5 },
  currentTarget: TARGETS[0],
  unlockedTargets: ['jiangxirong'],
  crits: 0,
  maxDamage: 0,
  damageHistory: [],
  shopFilter: 'all'
};

// ========== DOM元素 ==========
const $ = id => document.getElementById(id);

const el = {
  coinsDisplay: $('coins-display'),
  stageNum: $('stage-num'),
  themeToggle: $('theme-toggle'),
  myCount: $('my-count'),
  weaponStat: $('weapon-stat'),
  attackBtn: $('attack-btn'),
  npcAvatar: $('npc-avatar'),
  npcName: $('npc-name'),
  dialogueText: $('dialogue-text'),
  damageNumber: $('damage-number'),
  targetTrack: $('target-track'),
  targetPrev: $('target-prev'),
  targetNext: $('target-next'),
  pageAttack: $('page-attack'),
  pageSkills: $('page-skills'),
  pageShop: $('page-shop'),
  pageAchievements: $('page-achievements'),
  pageStats: $('page-stats'),
  pageRanking: $('page-ranking'),
  shopGrid: $('shop-grid'),
  achievementsList: $('achievements-list'),
  claimAllBtn: $('claim-all-btn'),
  rankingList: $('ranking-list'),
  refreshRanking: $('refresh-ranking'),
  statHits: $('stat-hits'),
  statCoins: $('stat-coins'),
  statWeapons: $('stat-weapons'),
  statCrits: $('stat-crits'),
  statMax: $('stat-max'),
  statAchievements: $('stat-achievements'),
  modalOverlay: $('modal-overlay'),
  achievementPopup: $('achievement-popup'),
  popupIcon: $('popup-icon'),
  popupName: $('popup-name'),
  purchasePopup: $('purchase-popup'),
  purchaseName: $('purchase-name'),
  stagePopup: $('stage-popup'),
  popupStageNum: $('popup-stage-num'),
  popupStageText: $('popup-stage-text')
};

const socket = io();

// ========== 初始化 ==========
document.addEventListener('DOMContentLoaded', () => {
  loadTheme();
  loadGameData();
  setupEventListeners();
  setupSocketListeners();
  renderShop();
  renderAchievements();
  renderTargetSelector();
  updateUI();
  initDamageChart();

  // 战斗系统初始化
  initBattleDOM();
  initBattleEvents();
  resetBattle();
});

// ========== 数据持久化 ==========
function loadGameData() {
  const saved = localStorage.getItem('gameData');
  if (saved) {
    const data = JSON.parse(saved);
    gameState.coins = data.coins || 0;
    gameState.totalCoinsEarned = data.totalCoinsEarned || 0;
    gameState.ownedWeapons = data.ownedWeapons || ['fist'];
    gameState.unlockedAchievements = data.unlockedAchievements || [];
    gameState.claimedAchievements = data.claimedAchievements || [];
    gameState.unlockedTargets = data.unlockedTargets || ['jiangxirong'];
    gameState.crits = data.crits || 0;
    gameState.maxDamage = data.maxDamage || 0;
    gameState.damageHistory = data.damageHistory || [];

    WEAPONS.forEach(w => w.owned = gameState.ownedWeapons.includes(w.id));

    if (data.currentWeaponId) {
      const weapon = WEAPONS.find(w => w.id === data.currentWeaponId);
      if (weapon && weapon.owned) gameState.currentWeapon = weapon;
    }

    if (data.currentTargetId) {
      const target = TARGETS.find(t => t.id === data.currentTargetId);
      if (target && gameState.unlockedTargets.includes(target.id)) {
        gameState.currentTarget = target;
      }
    }
  }
}

function saveGameData() {
  const data = {
    coins: gameState.coins,
    totalCoinsEarned: gameState.totalCoinsEarned,
    ownedWeapons: gameState.ownedWeapons,
    unlockedAchievements: gameState.unlockedAchievements,
    claimedAchievements: gameState.claimedAchievements,
    unlockedTargets: gameState.unlockedTargets,
    currentWeaponId: gameState.currentWeapon.id,
    currentTargetId: gameState.currentTarget.id,
    crits: gameState.crits,
    maxDamage: gameState.maxDamage,
    damageHistory: gameState.damageHistory.slice(-50)
  };
  localStorage.setItem('gameData', JSON.stringify(data));
}

// ========== 主题切换 ==========
function loadTheme() {
  const saved = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
  el.themeToggle.textContent = saved === 'dark' ? '🌙' : '☀️';
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const newTheme = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
  el.themeToggle.textContent = newTheme === 'dark' ? '🌙' : '☀️';
}

// ========== 页面导航 ==========
function switchPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));

  $(pageId).classList.add('active');
  document.querySelector(`[data-page="${pageId}"]`).classList.add('active');
}

// ========== 事件监听 ==========
function setupEventListeners() {
  el.themeToggle.addEventListener('click', toggleTheme);

  el.attackBtn.addEventListener('click', () => {
    if (gameState.isConnected) performAttack();
  });

  // 底部导航
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', () => switchPage(btn.dataset.page));
  });

  // 攻击方式选择
  document.querySelectorAll('.skill-card').forEach(card => {
    card.addEventListener('click', () => {
      document.querySelectorAll('.skill-card').forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      gameState.currentAttackMode = card.dataset.mode;
    });
  });

  // 攻击对象切换
  el.targetPrev.addEventListener('click', () => scrollTarget(-1));
  el.targetNext.addEventListener('click', () => scrollTarget(1));

  // 商店标签
  document.querySelectorAll('.shop-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.shop-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      gameState.shopFilter = tab.dataset.type;
      renderShop();
    });
  });

  // 一键领取
  el.claimAllBtn.addEventListener('click', claimAllAchievements);

  // 排行榜刷新
  el.refreshRanking.addEventListener('click', updateRanking);

  // 键盘攻击
  document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && gameState.isConnected && el.pageAttack.classList.contains('active')) {
      e.preventDefault();
      performAttack();
    }
  });

  // 弹窗关闭
  el.modalOverlay.addEventListener('click', closeAllModals);
}

function scrollTarget(direction) {
  const scrollAmount = 100;
  el.targetTrack.scrollBy({ left: direction * scrollAmount, behavior: 'smooth' });
}

// ========== Socket事件 ==========
function setupSocketListeners() {
  socket.on('connect', () => {
    gameState.isConnected = true;
  });

  socket.on('disconnect', () => {
    gameState.isConnected = false;
  });

  socket.on('initData', (data) => {
    gameState.myId = data.userId;
    gameState.myName = data.userName;
    gameState.totalPunishments = data.state.totalPunishments;
    updateUsers(data.state.users);
  });

  socket.on('stateUpdate', (data) => {
    gameState.totalPunishments = data.totalPunishments;
    updateUsers(data.users);
    updateUI();
  });

  socket.on('stageChange', (data) => {
    if (data.userId === gameState.myId) {
      gameState.myStage = data.newStage;
      showStagePopup(data.newStage, data.newText);
      checkAchievements('stage', data.newStage);
    }
  });
}

// ========== 攻击逻辑 ==========
function performAttack() {
  const baseDamage = gameState.attackModeDamage[gameState.currentAttackMode];
  const weaponBonus = gameState.currentWeapon.damageBonus;
  let damage = baseDamage + weaponBonus;

  const isCrit = Math.random() < CONFIG.critChance;
  if (isCrit) {
    damage *= CONFIG.critMultiplier;
    gameState.crits++;
  }

  socket.emit('punish');

  const coinsEarned = CONFIG.baseCoinsPerHit + gameState.currentWeapon.coinsBonus + (isCrit ? 2 : 0);
  gameState.coins += coinsEarned;
  gameState.totalCoinsEarned += coinsEarned;
  gameState.myCount++;
  gameState.maxDamage = Math.max(gameState.maxDamage, damage);
  gameState.damageHistory.push(damage);
  if (gameState.damageHistory.length > 50) gameState.damageHistory.shift();

  playAttackFeedback(damage, isCrit);
  showDamageNumber(damage, isCrit);
  updateDialogue();

  checkAchievements('hits', gameState.myCount);
  checkAchievements('coins', gameState.totalCoinsEarned);

  saveGameData();
  updateUI();
  updateDamageChart();
}

function playAttackFeedback(damage, isCrit) {
  el.npcAvatar.classList.add('hit');
  document.querySelector('.hit-flash').classList.add('active');

  setTimeout(() => {
    el.npcAvatar.classList.remove('hit');
    document.querySelector('.hit-flash').classList.remove('active');
  }, 300);

  playSound(isCrit);
}

function showDamageNumber(damage, isCrit) {
  el.damageNumber.textContent = isCrit ? `暴击! ${damage}` : `-${damage}`;
  el.damageNumber.className = 'damage-number' + (isCrit ? ' crit' : '');
  void el.damageNumber.offsetWidth;
  el.damageNumber.classList.add('show');
}

function updateDialogue() {
  const texts = stageTexts[gameState.myStage] || stageTexts[1];
  const index = Math.floor(Math.random() * texts.length);
  el.dialogueText.textContent = texts[index];
}

function playSound(isCrit) {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.frequency.value = isCrit ? 600 : 200 + Math.random() * 100;
    osc.type = isCrit ? 'square' : 'sine';
    gain.gain.setValueAtTime(isCrit ? 0.4 : 0.3, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + (isCrit ? 0.2 : 0.1));
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + (isCrit ? 0.2 : 0.1));
  } catch (e) {}
}

// ========== 商店系统 ==========
function renderShop() {
  const items = gameState.shopFilter === 'all'
    ? WEAPONS
    : WEAPONS.filter(w => w.type === gameState.shopFilter);

  el.shopGrid.innerHTML = items.map(weapon => `
    <div class="shop-item ${weapon.owned ? 'owned' : ''} ${gameState.currentWeapon.id === weapon.id ? 'equipped' : ''} ${weapon.rarity >= 5 ? 'five-star' : ''}" data-weapon-id="${weapon.id}">
      <span class="shop-item-icon">${weapon.icon}</span>
      <div class="shop-item-name">${weapon.name}</div>
      <div class="shop-item-desc">伤害+${weapon.damageBonus} | 金币+${weapon.coinsBonus}</div>
      ${weapon.owned
        ? (gameState.currentWeapon.id === weapon.id ? '' : '<span class="shop-item-owned">已装备</span>')
        : `<span class="shop-item-price">🪙 ${weapon.price}</span>`}
    </div>
  `).join('');

  el.shopGrid.querySelectorAll('.shop-item:not(.owned)').forEach(item => {
    item.addEventListener('click', () => buyWeapon(item.dataset.weaponId));
  });

  el.shopGrid.querySelectorAll('.shop-item.owned').forEach(item => {
    item.addEventListener('click', () => equipWeapon(item.dataset.weaponId));
  });
}

function buyWeapon(weaponId) {
  const weapon = WEAPONS.find(w => w.id === weaponId);
  if (!weapon || weapon.owned) return;
  if (gameState.coins < weapon.price) {
    showPurchasePopup('金币不足！');
    return;
  }

  gameState.coins -= weapon.price;
  weapon.owned = true;
  gameState.ownedWeapons.push(weaponId);
  gameState.currentWeapon = weapon;

  checkAchievements('weapons', gameState.ownedWeapons.length);
  saveGameData();
  updateUI();
  renderShop();
  showPurchasePopup(weapon.name);
}

function equipWeapon(weaponId) {
  const weapon = WEAPONS.find(w => w.id === weaponId);
  if (!weapon || !weapon.owned) return;

  gameState.currentWeapon = weapon;
  saveGameData();
  updateUI();
  renderShop();
}

// ========== 成就系统 ==========
function renderAchievements() {
  el.achievementsList.innerHTML = ACHIEVEMENTS.map(ach => {
    const unlocked = gameState.unlockedAchievements.includes(ach.id);
    const claimed = gameState.claimedAchievements.includes(ach.id);
    const canClaim = unlocked && !claimed;

    return `
      <div class="achievement-item ${unlocked ? 'unlocked' : 'locked'}">
        <div class="achievement-icon">${ach.icon}</div>
        <div class="achievement-info">
          <div class="achievement-name">${ach.name}</div>
          <div class="achievement-desc">${ach.desc}</div>
        </div>
        <div class="achievement-reward">+${ach.reward} 🪙</div>
        ${canClaim ? `<button class="achievement-claim" data-ach-id="${ach.id}">领取</button>` : ''}
      </div>
    `;
  }).join('');

  el.achievementsList.querySelectorAll('.achievement-claim').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      claimAchievement(btn.dataset.achId);
    });
  });

  updateClaimAllButton();
}

function updateClaimAllButton() {
  const canClaimAny = ACHIEVEMENTS.some(ach =>
    gameState.unlockedAchievements.includes(ach.id) &&
    !gameState.claimedAchievements.includes(ach.id)
  );
  el.claimAllBtn.disabled = !canClaimAny;
}

function claimAchievement(achId) {
  const ach = ACHIEVEMENTS.find(a => a.id === achId);
  if (!ach || gameState.claimedAchievements.includes(achId)) return;

  gameState.coins += ach.reward;
  gameState.claimedAchievements.push(achId);

  showAchievementPopup(ach);
  saveGameData();
  updateUI();
  renderAchievements();
}

function claimAllAchievements() {
  const toClaim = ACHIEVEMENTS.filter(ach =>
    gameState.unlockedAchievements.includes(ach.id) &&
    !gameState.claimedAchievements.includes(ach.id)
  );

  if (toClaim.length === 0) return;

  let totalReward = 0;
  toClaim.forEach(ach => {
    gameState.coins += ach.reward;
    gameState.claimedAchievements.push(ach.id);
    totalReward += ach.reward;
  });

  showPurchasePopup(`领取 ${toClaim.length} 个成就！+${totalReward} 🪙`);
  saveGameData();
  updateUI();
  renderAchievements();
}

function checkAchievements(type, value) {
  ACHIEVEMENTS.forEach(ach => {
    if (ach.type !== type) return;
    if (gameState.unlockedAchievements.includes(ach.id)) return;

    if (value >= ach.requirement) {
      gameState.unlockedAchievements.push(ach.id);
      showAchievementPopup(ach);
    }
  });
}

// ========== 攻击对象 ==========
function renderTargetSelector() {
  el.targetTrack.innerHTML = TARGETS.map(target => {
    const unlocked = gameState.unlockedTargets.includes(target.id);
    const active = gameState.currentTarget.id === target.id;

    return `
      <div class="target-card ${unlocked ? '' : 'locked'} ${active ? 'active' : ''}" data-target-id="${target.id}">
        <div class="target-avatar">
          ${unlocked ? `<img src="${target.image}" alt="${target.name}">` : '<span>🔒</span>'}
        </div>
        <div class="target-name">${target.name}</div>
        <div class="target-cost">${unlocked ? '已解锁' : `🪙 ${target.price}`}</div>
      </div>
    `;
  }).join('');

  el.targetTrack.querySelectorAll('.target-card').forEach(card => {
    card.addEventListener('click', () => selectTarget(card.dataset.targetId));
  });
}

function selectTarget(targetId) {
  const target = TARGETS.find(t => t.id === targetId);
  if (!target) return;

  if (!gameState.unlockedTargets.includes(targetId)) {
    if (gameState.coins >= target.price) {
      gameState.coins -= target.price;
      gameState.unlockedTargets.push(targetId);
      showPurchasePopup(`解锁 ${target.name}！`);
    } else {
      showPurchasePopup('金币不足！');
      return;
    }
  }

  gameState.currentTarget = target;
  el.npcAvatar.src = target.image;
  el.npcName.textContent = target.name;

  saveGameData();
  updateUI();
  renderTargetSelector();
}

// ========== UI更新 ==========
function updateUI() {
  el.coinsDisplay.textContent = gameState.coins;
  el.stageNum.textContent = gameState.myStage;
  el.myCount.textContent = gameState.myCount;
  el.weaponStat.textContent = `${gameState.currentWeapon.icon} ${gameState.currentWeapon.name}`;

  // 统计页
  el.statHits.textContent = gameState.myCount;
  el.statCoins.textContent = gameState.totalCoinsEarned;
  el.statWeapons.textContent = gameState.ownedWeapons.length;
  el.statCrits.textContent = gameState.crits;
  el.statMax.textContent = gameState.maxDamage;
  el.statAchievements.textContent = gameState.unlockedAchievements.length;
}

function updateUsers(users) {
  gameState.users = users;
  const myUser = users.find(u => u.id === gameState.myId);
  if (myUser) {
    gameState.myCount = myUser.count;
    gameState.myStage = myUser.stage;
  }
  updateRanking();
  updateUI();
}

function updateRanking() {
  const sorted = [...gameState.users].sort((a, b) => b.count - a.count).slice(0, 10);

  el.rankingList.innerHTML = sorted.map((user, i) => {
    const isMe = user.id === gameState.myId;
    const rankClass = i === 0 ? 'gold' : i === 1 ? 'silver' : i === 2 ? 'bronze' : '';
    const rankSymbol = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `${i + 1}`;

    return `
      <div class="ranking-item ${rankClass} ${isMe ? 'current' : ''}">
        <span class="ranking-rank ${rankClass}">${rankSymbol}</span>
        <span class="ranking-name">${user.name}${isMe ? ' (我)' : ''}</span>
        <span class="ranking-count">${user.count}</span>
      </div>
    `;
  }).join('');
}

// ========== 伤害走势图 ==========
let damageChartCtx = null;

function initDamageChart() {
  const canvas = $('damage-chart');
  if (!canvas) return;
  damageChartCtx = canvas.getContext('2d');
  drawDamageChart();
}

function updateDamageChart() {
  drawDamageChart();
}

function drawDamageChart() {
  if (!damageChartCtx) return;
  const ctx = damageChartCtx;
  const canvas = ctx.canvas;
  const width = canvas.width;
  const height = canvas.height;

  ctx.clearRect(0, 0, width, height);

  if (gameState.damageHistory.length < 2) {
    ctx.fillStyle = '#5a5a6a';
    ctx.font = '12px Noto Sans SC';
    ctx.textAlign = 'center';
    ctx.fillText('打击后显示伤害走势图', width / 2, height / 2);
    return;
  }

  const data = gameState.damageHistory.slice(-20);
  const max = Math.max(...data, 10);
  const stepX = (width - 40) / (data.length - 1);

  // 绘制网格
  ctx.strokeStyle = 'rgba(255,255,255,0.05)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const y = 20 + (height - 40) * i / 4;
    ctx.beginPath();
    ctx.moveTo(20, y);
    ctx.lineTo(width - 20, y);
    ctx.stroke();
  }

  // 绘制渐变填充
  const gradient = ctx.createLinearGradient(0, 0, 0, height);
  gradient.addColorStop(0, 'rgba(0, 245, 255, 0.3)');
  gradient.addColorStop(1, 'rgba(0, 245, 255, 0)');

  ctx.beginPath();
  ctx.moveTo(20, height - 20);
  data.forEach((val, i) => {
    const x = 20 + i * stepX;
    const y = height - 20 - (val / max) * (height - 40);
    if (i === 0) ctx.lineTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.lineTo(20 + (data.length - 1) * stepX, height - 20);
  ctx.closePath();
  ctx.fillStyle = gradient;
  ctx.fill();

  // 绘制线条
  ctx.beginPath();
  ctx.strokeStyle = '#00f5ff';
  ctx.lineWidth = 2;
  ctx.lineJoin = 'round';
  data.forEach((val, i) => {
    const x = 20 + i * stepX;
    const y = height - 20 - (val / max) * (height - 40);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.stroke();

  // 绘制点
  data.forEach((val, i) => {
    const x = 20 + i * stepX;
    const y = height - 20 - (val / max) * (height - 40);
    ctx.beginPath();
    ctx.arc(x, y, 3, 0, Math.PI * 2);
    ctx.fillStyle = '#00f5ff';
    ctx.fill();
  });
}

// ========== 弹窗 ==========
function showAchievementPopup(ach) {
  el.popupIcon.textContent = ach.icon;
  el.popupName.textContent = ach.name;
  el.modalOverlay.classList.remove('hidden');
  el.achievementPopup.classList.remove('hidden');
  setTimeout(closeAllModals, 2000);
}

function showPurchasePopup(text) {
  el.purchaseName.textContent = text;
  el.modalOverlay.classList.remove('hidden');
  el.purchasePopup.classList.remove('hidden');
  setTimeout(closeAllModals, 1500);
}

function showStagePopup(stage, text) {
  el.popupStageNum.textContent = `阶段 ${stage}`;
  el.popupStageText.textContent = text;
  el.modalOverlay.classList.remove('hidden');
  el.stagePopup.classList.remove('hidden');
  setTimeout(closeAllModals, 2000);
}

function closeAllModals() {
  el.modalOverlay.classList.add('hidden');
  el.achievementPopup.classList.add('hidden');
  el.purchasePopup.classList.add('hidden');
  el.stagePopup.classList.add('hidden');
}

// ========== 1v1 对战系统 ==========

// 元素克制: fire > wind > water > thunder > fire
const ELEMENT_ADVANTAGE = {
  fire: 'wind',
  wind: 'water',
  water: 'thunder',
  thunder: 'fire'
};

const ELEMENT_EMOJI = {
  fire: '🔥',
  wind: '🌿',
  water: '💧',
  thunder: '⚡',
  ice: '❄️'
};

// 技能配置（血量1000，技能数值×10）
const SKILLS = {
  attack: {
    name: '攻击',
    element: null,
    minDmg: 60, maxDmg: 120,
    critChance: 0.12,
    energyGain: 10,
    ultimateGain: 5,
    desc: '无属性攻击，稳定输出，不触发反应'
  },
  fire: {
    name: '火球术',
    element: 'fire',
    minDmg: 150, maxDmg: 250,
    critChance: 0.15,
    energyGain: 0,
    ultimateGain: 15,
    applyEffect: { type: 'burn', damage: 80 },
    desc: '🔥 火属性 · 遇水→蒸发(1.5x) · 遇冰→融化(1.2x) · 灼烧2回合'
  },
  water: {
    name: '水冲击',
    element: 'water',
    minDmg: 120, maxDmg: 200,
    critChance: 0.15,
    energyGain: 0,
    ultimateGain: 15,
    applyEffect: { type: 'wet' },
    desc: '💧 水属性 · 附着水元素 · 水+火→蒸发 · 水+冰→冻结'
  },
  thunder: {
    name: '雷电术',
    element: 'thunder',
    minDmg: 180, maxDmg: 280,
    critChance: 0.18,
    energyGain: 0,
    ultimateGain: 20,
    applyEffect: { type: 'shock', damage: 60 },
    desc: '⚡ 雷属性 · 遇水→感电(2x持续伤害) · 3回合感电'
  },
  wind: {
    name: '风刃',
    element: 'wind',
    minDmg: 140, maxDmg: 240,
    critChance: 0.18,
    energyGain: 0,
    ultimateGain: 15,
    applyEffect: { type: 'speed' },
    desc: '🌿 风属性 · 触发扩散(1.3x+清除元素) · 加速：自身伤害+20%'
  },
  ice: {
    name: '冰冻术',
    element: 'ice',
    minDmg: 100, maxDmg: 180,
    critChance: 0.12,
    energyGain: 0,
    ultimateGain: 12,
    applyEffect: { type: 'freeze' },
    desc: '❄️ 冰属性 · 附着冰元素 · 水+冰→冻结(1回合) · 基础有30%直接冻结几率'
  },
  defend: {
    name: '护盾',
    element: null,
    minDmg: 0, maxDmg: 0,
    energyGain: 15,
    ultimateGain: 10,
    applyEffect: { type: 'shield', reduction: 0.4 },
    desc: '🛡️ 生成护盾，减免40%伤害，持续2回合'
  },
  ultimate: {
    name: '必杀技',
    element: null,
    minDmg: 500, maxDmg: 800,
    critChance: 0.35,
    energyGain: 0,
    ultimateGain: 0,
    cost: 100,
    desc: '💥 消耗100%必杀能量，造成巨额伤害，自动触发当前最优元素反应'
  }
};

// 战斗状态
const battleState = {
  playerHP: 1000, playerMaxHP: 1000,
  enemyHP: 1000, enemyMaxHP: 1000,
  playerEnergy: 0, playerUltimate: 0,
  enemyEnergy: 0, enemyUltimate: 0,
  turn: 'player',
  round: 1,
  combo: 0,
  streak: 0,
  lastElement: null,
  playerElement: null,
  enemyElement: null,
  playerBuffs: [],
  enemyBuffs: [],
  gameOver: false,
  battleCount: 0
};

// 战斗DOM元素
const battleEl = {};

function initBattleDOM() {
  const ids = ['enemy-hp-fill', 'enemy-hp-text', 'player-hp-fill', 'player-hp-text',
    'energy-fill', 'energy-text', 'ultimate-fill', 'ultimate-text',
    'enemy-damage', 'player-damage', 'battle-log', 'skill-info', 'ultimate-btn',
    'combo-count', 'turn-display', 'streak-count', 'enemy-buffs', 'player-buffs',
    'enemy-element', 'player-element', 'enemy-avatar'];
  ids.forEach(id => {
    battleEl[id] = document.getElementById(id);
  });
  battleEl.skillButtons = document.querySelectorAll('.battle-skill-btn');
  battleEl.enemySection = document.querySelector('.enemy-section');
  battleEl.playerSection = document.querySelector('.player-section');
}

function resetBattle() {
  battleState.playerHP = 1000;
  battleState.enemyHP = 1000;
  battleState.playerEnergy = 0;
  battleState.playerUltimate = 0;
  battleState.enemyEnergy = 0;
  battleState.enemyUltimate = 0;
  battleState.turn = 'player';
  battleState.round = 1;
  battleState.combo = 0;
  battleState.lastElement = null;
  battleState.playerElement = null;
  battleState.enemyElement = null;
  battleState.playerBuffs = [];
  battleState.enemyBuffs = [];
  battleState.gameOver = false;
  battleState.battleCount++;

  if (battleEl['battle-log']) {
    battleEl['battle-log'].innerHTML = '<div class="log-entry">⚔️ 战斗开始！善用元素反应造成更高伤害！</div>';
  }

  if (battleEl['enemy-avatar'] && gameState.currentTarget) {
    battleEl['enemy-avatar'].src = gameState.currentTarget.image;
  }

  updateBattleUI();
  updateSkillButtons();
  updateBuffsDisplay();
  updateComboDisplay();
  updateTurnDisplay();
}

// ========== 元素反应系统 ==========
// 元素反应定义
const ELEMENT_REACTIONS = {
  // 目标已有水 -> 用火 -> 蒸发 1.5x
  'water+fire': { name: '蒸发', multiplier: 1.5, clear: true, color: '#ff9966' },
  // 目标已有水 -> 用冰 -> 冻结
  'water+ice': { name: '冻结', multiplier: 1.0, freeze: true, clear: true, color: '#66ccff' },
  // 目标已有水 -> 用雷 -> 感电
  'water+thunder': { name: '感电', multiplier: 1.3, clear: false, shock: true, color: '#aa66ff' },
  // 目标已有冰 -> 用火 -> 融化
  'ice+fire': { name: '融化', multiplier: 1.2, clear: true, color: '#ffcc66' },
  // 目标已有冰 -> 用水 -> 冻结（先冰再水也能冻）
  'ice+water': { name: '冻结', multiplier: 1.0, freeze: true, clear: true, color: '#66ccff' },
  // 目标有任意元素 -> 风扩散
  'fire+wind': { name: '扩散·火', multiplier: 1.3, clear: true, color: '#ff6644', spreadDmg: 100 },
  'water+wind': { name: '扩散·水', multiplier: 1.3, clear: true, color: '#4488ff', spreadDmg: 80 },
  'ice+wind': { name: '扩散·冰', multiplier: 1.3, clear: true, color: '#66ccff', spreadDmg: 80 },
  'thunder+wind': { name: '扩散·雷', multiplier: 1.3, clear: true, color: '#aa66ff', spreadDmg: 100 }
};

// 检查并触发元素反应
function checkElementReaction(attackElement, target, baseDamage) {
  if (!attackElement) return { damage: baseDamage, reaction: null, extraEffects: [] };

  const targetElement = target === 'enemy' ? battleState.enemyElement : battleState.playerElement;
  if (!targetElement) return { damage: baseDamage, reaction: null, extraEffects: [] };

  const key = targetElement + '+' + attackElement;
  const reaction = ELEMENT_REACTIONS[key];

  if (reaction) {
    let finalDamage = Math.floor(baseDamage * reaction.multiplier);
    const extraEffects = [];

    if (reaction.freeze) {
      extraEffects.push({ type: 'freeze', turns: 1 });
    }
    if (reaction.shock) {
      extraEffects.push({ type: 'shock', damage: Math.floor(baseDamage * 0.3), turns: 2 });
    }
    if (reaction.spreadDmg) {
      finalDamage += reaction.spreadDmg;
    }

    return {
      damage: finalDamage,
      reaction: reaction,
      extraEffects: extraEffects,
      clear: reaction.clear
    };
  }

  return { damage: baseDamage, reaction: null, extraEffects: [] };
}

// 应用元素附着
function applyElement(element, target) {
  if (!element) return;
  if (target === 'enemy') {
    battleState.enemyElement = element;
  } else {
    battleState.playerElement = element;
  }
}

// 清除元素
function clearElement(target) {
  if (target === 'enemy') {
    battleState.enemyElement = null;
  } else {
    battleState.playerElement = null;
  }
}

// 更新元素图标显示
function updateElementDisplay() {
  const enemyIcon = battleEl['enemy-element'];
  const playerIcon = battleEl['player-element'];
  if (enemyIcon) {
    if (battleState.enemyElement) {
      enemyIcon.textContent = ELEMENT_EMOJI[battleState.enemyElement] || '';
      enemyIcon.classList.add('show');
    } else {
      enemyIcon.classList.remove('show');
    }
  }
  if (playerIcon) {
    if (battleState.playerElement) {
      playerIcon.textContent = ELEMENT_EMOJI[battleState.playerElement] || '';
      playerIcon.classList.add('show');
    } else {
      playerIcon.classList.remove('show');
    }
  }
}

function updateBattleUI() {
  if (!battleEl['enemy-hp-fill']) return;

  const eHpPct = (battleState.enemyHP / battleState.enemyMaxHP) * 100;
  const pHpPct = (battleState.playerHP / battleState.playerMaxHP) * 100;
  const energyPct = (battleState.playerEnergy / 100) * 100;
  const ultimatePct = battleState.playerUltimate;

  battleEl['enemy-hp-fill'].style.width = Math.max(eHpPct, 5) + '%';
  battleEl['enemy-hp-text'].textContent = battleState.enemyHP + ' / ' + battleState.enemyMaxHP;

  battleEl['player-hp-fill'].style.width = Math.max(pHpPct, 5) + '%';
  battleEl['player-hp-text'].textContent = battleState.playerHP + ' / ' + battleState.playerMaxHP;

  battleEl['energy-fill'].style.width = energyPct + '%';
  battleEl['energy-text'].textContent = battleState.playerEnergy + ' / 100';

  battleEl['ultimate-fill'].style.width = ultimatePct + '%';
  battleEl['ultimate-text'].textContent = '💥 ' + ultimatePct + '%';

  // HP颜色变化
  ['enemy-hp-fill', 'player-hp-fill'].forEach(key => {
    const el = battleEl[key];
    el.classList.remove('low-hp', 'critical-hp');
    const pct = key === 'enemy-hp-fill' ? eHpPct : pHpPct;
    if (pct <= 20) el.classList.add('critical-hp');
    else if (pct <= 40) el.classList.add('low-hp');
  });

  // 必杀技按钮
  if (battleEl['ultimate-btn']) {
    if (battleState.playerUltimate >= 100) {
      battleEl['ultimate-btn'].classList.add('ready');
    } else {
      battleEl['ultimate-btn'].classList.remove('ready');
    }
  }
}

function updateSkillButtons() {
  if (!battleEl.skillButtons) return;
  const canAct = battleState.turn === 'player' && !battleState.gameOver &&
                 !battleState.playerBuffs.some(b => b.type === 'freeze');

  battleEl.skillButtons.forEach(btn => {
    const skill = btn.dataset.skill;

    if (skill === 'restart') {
      btn.disabled = false;
      return;
    }

    let disabled = !canAct;
    if (skill === 'ultimate' && battleState.playerUltimate < 100) {
      disabled = true;
    }

    btn.disabled = disabled;
  });
}

function updateBuffsDisplay() {
  if (battleEl['enemy-buffs']) {
    battleEl['enemy-buffs'].innerHTML = battleState.enemyBuffs.map(b => {
      const icons = { burn: '🔥', freeze: '❄️', shock: '⚡', shield: '🛡️', speed: '💨', wet: '💧' };
      return `<span class="buff-tag ${b.type}">${icons[b.type] || ''} ${b.turns || 0}</span>`;
    }).join('');
  }

  if (battleEl['player-buffs']) {
    battleEl['player-buffs'].innerHTML = battleState.playerBuffs.map(b => {
      const icons = { burn: '🔥', freeze: '❄️', shock: '⚡', shield: '🛡️', speed: '💨', wet: '💧' };
      return `<span class="buff-tag ${b.type}">${icons[b.type] || ''} ${b.turns || 0}</span>`;
    }).join('');
  }

  // 更新fighter section状态
  if (battleEl.enemySection) {
    battleEl.enemySection.classList.toggle('frozen', battleState.enemyBuffs.some(b => b.type === 'freeze'));
    battleEl.enemySection.classList.toggle('burning', battleState.enemyBuffs.some(b => b.type === 'burn'));
    battleEl.enemySection.classList.toggle('immune', battleState.enemyBuffs.some(b => b.type === 'shield'));
  }

  if (battleEl.playerSection) {
    battleEl.playerSection.classList.toggle('frozen', battleState.playerBuffs.some(b => b.type === 'freeze'));
    battleEl.playerSection.classList.toggle('immune', battleState.playerBuffs.some(b => b.type === 'shield'));
  }
}

function updateComboDisplay() {
  if (battleEl['combo-count']) {
    battleEl['combo-count'].textContent = battleState.combo;
    if (battleState.combo > 0) {
      battleEl['combo-count'].classList.add('active');
      setTimeout(() => battleEl['combo-count'].classList.remove('active'), 300);
    }
  }
}

function updateTurnDisplay() {
  if (battleEl['turn-display']) {
    battleEl['turn-display'].textContent = '回合 ' + battleState.round;
  }
  if (battleEl['streak-count']) {
    battleEl['streak-count'].textContent = battleState.streak;
  }
}

function showSkillInfo(skill) {
  if (!battleEl['skill-info']) return;
  const s = SKILLS[skill];
  if (!s) {
    battleEl['skill-info'].innerHTML = '<span class="skill-info-text">选择技能发起攻击！</span>';
    return;
  }
  battleEl['skill-info'].innerHTML = '<span class="skill-info-text">' + s.desc + '</span>';
}

function addLog(text, type) {
  if (!battleEl['battle-log']) return;
  const entry = document.createElement('div');
  entry.className = 'log-entry' + (type ? ' ' + type : '');
  entry.textContent = text;
  battleEl['battle-log'].appendChild(entry);
  battleEl['battle-log'].scrollTop = battleEl['battle-log'].scrollHeight;
}

function showDamage(target, value, type, extra) {
  const el = target === 'enemy' ? battleEl['enemy-damage'] : battleEl['player-damage'];
  const section = target === 'enemy' ? battleEl.enemySection : battleEl.playerSection;

  if (!el) return;

  // 攻击动画
  if (section) {
    section.classList.add('attacking');
    setTimeout(() => {
      section.classList.remove('attacking');
      section.classList.add('hit');
      setTimeout(() => section.classList.remove('hit'), 300);
    }, 200);
  }

  // 伤害数字
  let text = '';
  let cls = 'battle-damage-number';

  if (type === 'crit') {
    text = '暴击! ' + value;
    cls += ' crit';
  } else if (type === 'element') {
    text = value;
    cls += ' element';
  } else if (type === 'heal') {
    text = '+' + value;
    cls += ' heal';
  } else if (type === 'shield') {
    text = '护盾 ' + value;
    cls += ' shield';
  } else {
    text = '-' + value;
  }

  if (extra === 'advantage') cls += ' crit';

  el.className = cls;
  el.textContent = text;
  void el.offsetWidth;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 1000);

  // 元素图标
  if (extra && ELEMENT_EMOJI[extra]) {
    const iconEl = target === 'enemy' ? battleEl['enemy-element'] : battleEl['player-element'];
    if (iconEl) {
      iconEl.textContent = ELEMENT_EMOJI[extra];
      iconEl.className = 'element-icon ' + extra + ' show';
      setTimeout(() => iconEl.classList.remove('show'), 1500);
    }
  }
}

function checkElementAdvantage(attackElement, defendElement) {
  if (!attackElement || !defendElement) return 1;
  if (ELEMENT_ADVANTAGE[attackElement] === defendElement) return 1.5;
  if (ELEMENT_ADVANTAGE[defendElement] === attackElement) return 0.7;
  return 1;
}

// ========== 新元素反应战斗逻辑 ==========
function processBuffs(target, isPlayerTurn) {
  const buffs = isPlayerTurn ? battleState.playerBuffs : battleState.enemyBuffs;
  let totalDamage = 0;
  const logs = [];

  // 倒序遍历避免索引问题
  for (let i = buffs.length - 1; i >= 0; i--) {
    const buff = buffs[i];
    if (buff.type === 'burn') {
      totalDamage += buff.damage;
      logs.push('🔥 灼烧造成 ' + buff.damage + ' 伤害');
    }
    if (buff.type === 'shock') {
      totalDamage += buff.damage;
      logs.push('⚡ 感电造成 ' + buff.damage + ' 伤害');
    }
    if (buff.turns !== undefined) {
      buff.turns--;
      if (buff.turns <= 0) {
        buffs.splice(i, 1);
      }
    }
  }

  if (totalDamage > 0) {
    if (isPlayerTurn) {
      battleState.playerHP = Math.max(0, battleState.playerHP - totalDamage);
    } else {
      battleState.enemyHP = Math.max(0, battleState.enemyHP - totalDamage);
    }
    logs.forEach(log => addLog(log, 'enemy-action'));
  }

  return totalDamage > 0;
}

// 应用技能效果（新系统）
function applySkillEffect(effect, target, targetIsPlayer) {
  if (!effect) return;

  const targetBuffs = targetIsPlayer ? battleState.playerBuffs : battleState.enemyBuffs;

  switch (effect.type) {
    case 'burn':
      targetBuffs.push({ type: 'burn', damage: effect.damage, turns: 2 });
      addLog('🔥 ' + (targetIsPlayer ? '你' : '敌人') + '进入灼烧状态', 'enemy-action');
      break;
    case 'freeze':
      targetBuffs.push({ type: 'freeze', turns: 1 });
      addLog('❄️ ' + (targetIsPlayer ? '你' : '敌人') + '被冻结了！跳过下回合', 'enemy-action');
      break;
    case 'shock':
      targetBuffs.push({ type: 'shock', damage: effect.damage, turns: 2 });
      addLog('⚡ ' + (targetIsPlayer ? '你' : '敌人') + '进入感电状态', 'enemy-action');
      break;
    case 'speed':
      targetBuffs.push({ type: 'speed', turns: 2 });
      addLog('🌿 ' + (targetIsPlayer ? '你' : '敌人') + '获得加速效果', 'player-action');
      break;
    case 'shield':
      // 先移除已有护盾
      for (let i = targetBuffs.length - 1; i >= 0; i--) {
        if (targetBuffs[i].type === 'shield') targetBuffs.splice(i, 1);
      }
      targetBuffs.push({ type: 'shield', reduction: effect.reduction, turns: 2 });
      addLog('🛡️ ' + (targetIsPlayer ? '你' : '敌人') + '获得护盾，减免40%伤害', 'player-action');
      break;
    case 'wet':
      targetBuffs.push({ type: 'wet', turns: 2 });
      addLog('💧 ' + (targetIsPlayer ? '你' : '敌人') + '被湿润了', 'player-action');
      break;
  }
}

function playerAction(skillKey) {
  if (battleState.gameOver || battleState.turn !== 'player') return;

  const skill = SKILLS[skillKey];
  if (!skill) return;

  // 必杀技检查
  if (skillKey === 'ultimate' && battleState.playerUltimate < 100) return;

  battleState.turn = 'enemy';
  updateSkillButtons();

  // 检查冻结
  if (battleState.playerBuffs.some(b => b.type === 'freeze')) {
    addLog('❄️ 你被冻结了！跳过这一回合', 'defeat');
    battleState.playerBuffs = battleState.playerBuffs.filter(b => b.type !== 'freeze');
    updateBuffsDisplay();
    setTimeout(() => enemyTurn(), 1000);
    return;
  }

  // === 护盾技能处理 ===
  if (skillKey === 'defend') {
    battleState.playerEnergy = Math.min(100, battleState.playerEnergy + skill.energyGain);
    battleState.playerUltimate = Math.min(100, battleState.playerUltimate + skill.ultimateGain);
    applySkillEffect(skill.applyEffect, 'player', true);
    showDamage('player', 0, 'shield', 'shield');
    if (battleEl.playerSection) {
      battleEl.playerSection.classList.add('defending');
      setTimeout(() => battleEl.playerSection.classList.remove('defending'), 500);
    }
    addLog('🛡️ 你使用护盾，减免40%伤害', 'player-action');
    updateBattleUI();
    updateBuffsDisplay();
    setTimeout(() => enemyTurn(), 1000);
    return;
  }

  // === 计算伤害 ===
  let damage = Math.floor(Math.random() * (skill.maxDmg - skill.minDmg + 1)) + skill.minDmg;
  const isCrit = Math.random() < skill.critChance;
  if (isCrit) damage = Math.floor(damage * 1.8);

  let reactionInfo = null;
  const elementUsed = skill.element;

  // 元素反应检查
  if (elementUsed) {
    const result = checkElementReaction(elementUsed, 'enemy', damage);
    if (result.reaction) {
      reactionInfo = result.reaction;
      damage = result.damage;

      // 触发反应的特效
      const reactionEmoji = {
        '蒸发': '💨',
        '融化': '🔥',
        '冻结': '❄️',
        '感电': '⚡'
      };
      const emoji = reactionEmoji[reactionInfo.name] || '✨';

      if (reactionInfo.freeze) {
        applySkillEffect({ type: 'freeze' }, 'enemy', false);
        addLog(emoji + ' 触发【' + reactionInfo.name + '】！敌人被冻结', 'element-advantage');
      } else if (result.extraEffects.length > 0) {
        result.extraEffects.forEach(ef => applySkillEffect(ef, 'enemy', false));
        addLog(emoji + ' 触发【' + reactionInfo.name + '】！伤害×' + reactionInfo.multiplier, 'element-advantage');
      } else {
        addLog(emoji + ' 触发【' + reactionInfo.name + '】！伤害×' + reactionInfo.multiplier, 'element-advantage');
      }

      // 反应后是否清除元素
      if (result.clear) {
        clearElement('enemy');
      }
    } else {
      // 无反应，附着新元素
      applyElement(elementUsed, 'enemy');
    }
  }

  // 敌人护盾减免
  const enemyShield = battleState.enemyBuffs.find(b => b.type === 'shield');
  if (enemyShield) {
    damage = Math.floor(damage * (1 - (enemyShield.reduction || 0.4)));
    addLog('🛡️ 敌人护盾减免了' + ((enemyShield.reduction || 0.4) * 100) + '%伤害', 'enemy-action');
  }

  // 玩家加速加成
  if (battleState.playerBuffs.some(b => b.type === 'speed')) {
    damage = Math.floor(damage * 1.2);
  }

  // 必杀技：自动触发敌人当前元素的最优反应
  if (skillKey === 'ultimate') {
    battleState.playerUltimate = 0;
    if (battleState.enemyElement) {
      addLog('💥 必杀·' + ELEMENT_EMOJI[battleState.enemyElement] + '爆击！穿透元素', 'crit');
      damage = Math.floor(damage * 1.3);
      clearElement('enemy');
    }
  }

  // 连击计数
  if (elementUsed && elementUsed !== battleState.lastElement) {
    battleState.combo++;
    if (battleState.combo >= 2) {
      const comboBonus = Math.min(battleState.combo * 0.15, 0.6);
      damage = Math.floor(damage * (1 + comboBonus));
      addLog('⚡ 不同元素连击×' + battleState.combo + '！伤害+' + Math.floor(comboBonus * 100) + '%', 'combo');
      battleState.playerUltimate = Math.min(100, battleState.playerUltimate + 3 * battleState.combo);
    }
  } else if (!elementUsed) {
    battleState.combo = 0;
  }
  battleState.lastElement = elementUsed;

  // 能量充能
  battleState.playerEnergy = Math.min(100, battleState.playerEnergy + skill.energyGain);
  battleState.playerUltimate = Math.min(100, battleState.playerUltimate + skill.ultimateGain);

  // 应用技能本身的附加效果（灼烧等）
  if (skill.applyEffect && elementUsed && !reactionInfo) {
    // 基础概率触发（非反应触发）
    if (skill.applyEffect.type === 'freeze') {
      if (Math.random() < 0.3) {
        applySkillEffect(skill.applyEffect, 'enemy', false);
      }
    } else if (skill.applyEffect.type === 'burn') {
      applySkillEffect(skill.applyEffect, 'enemy', false);
    } else if (skill.applyEffect.type === 'shock') {
      applySkillEffect(skill.applyEffect, 'enemy', false);
    } else if (skill.applyEffect.type === 'speed') {
      applySkillEffect(skill.applyEffect, 'player', true);
    } else if (skill.applyEffect.type === 'wet') {
      applySkillEffect(skill.applyEffect, 'enemy', false);
    }
  }

  // 扣血
  battleState.enemyHP = Math.max(0, battleState.enemyHP - damage);

  // 伤害显示
  const displayType = reactionInfo ? 'element' : (isCrit ? 'crit' : 'normal');
  showDamage('enemy', damage, displayType, elementUsed);

  const logType = reactionInfo ? 'element-advantage' : (isCrit ? 'crit' : 'player-action');
  const elementIcon = elementUsed ? (ELEMENT_EMOJI[elementUsed] || '') : '';
  addLog(elementIcon + ' 你使用' + skill.name + '造成 ' + damage + ' 伤害！', logType);

  // 更新UI
  updateBattleUI();
  updateBuffsDisplay();
  updateElementDisplay();

  // 检查胜负
  if (battleState.enemyHP <= 0) {
    setTimeout(() => showBattleResult(true), 800);
    return;
  }

  // 敌人回合（处理灼烧等持续伤害）
  if (processBuffs(false, false)) {
    updateBattleUI();
    updateBuffsDisplay();
    if (battleState.enemyHP <= 0) {
      setTimeout(() => showBattleResult(true), 800);
      return;
    }
  }

  setTimeout(() => enemyTurn(), 1200);
}

function enemyTurn() {
  if (battleState.gameOver) return;

  battleState.turn = 'enemy';
  battleState.round++;
  updateTurnDisplay();

  // 检查冻结
  if (battleState.enemyBuffs.some(b => b.type === 'freeze')) {
    addLog('❄️ 敌人被冻结了！跳过回合', 'player-action');
    battleState.enemyBuffs = battleState.enemyBuffs.filter(b => b.type !== 'freeze');
    updateBuffsDisplay();
    setTimeout(() => endEnemyTurn(), 1000);
    return;
  }

  // === 敌人AI：选择技能 ===
  const hpPct = battleState.enemyHP / battleState.enemyMaxHP;
  const skillsPool = ['attack', 'attack'];

  // 根据情况扩充技能池
  if (battleState.enemyUltimate >= 100 && hpPct < 0.5) {
    skillsPool.push('ultimate', 'ultimate');
  }
  if (hpPct < 0.5) {
    skillsPool.push('fire', 'water', 'thunder', 'wind', 'ice');
  }
  if (hpPct < 0.3) {
    skillsPool.push('defend', 'ice', 'ice'); // 低血量更防御
  }

  // 如果玩家身上有火元素 - 优先选蒸发 (水); 有水 - 优先冻结 (冰)
  if (battleState.playerElement === 'water') {
    skillsPool.push('fire', 'fire'); // 水+火蒸发
  }
  if (battleState.playerElement === 'ice' || battleState.playerElement === 'water') {
    skillsPool.push('ice');
  }

  const chosenSkill = skillsPool[Math.floor(Math.random() * skillsPool.length)];
  const skill = SKILLS[chosenSkill];

  // --- 处理护盾 ---
  if (chosenSkill === 'defend') {
    battleState.enemyEnergy = Math.min(100, battleState.enemyEnergy + 15);
    battleState.enemyUltimate = Math.min(100, battleState.enemyUltimate + 10);
    applySkillEffect(skill.applyEffect, 'enemy', false);
    addLog('🛡️ 敌人使用护盾！减免40%伤害', 'enemy-action');
    updateBattleUI();
    updateBuffsDisplay();
    setTimeout(() => endEnemyTurn(), 1000);
    return;
  }

  // --- 计算伤害 ---
  let damage = Math.floor(Math.random() * (skill.maxDmg - skill.minDmg + 1)) + skill.minDmg;
  const isCrit = Math.random() < skill.critChance;
  if (isCrit) damage = Math.floor(damage * 1.8);

  const elementUsed = skill.element;
  let reactionInfo = null;

  // 必杀技
  if (chosenSkill === 'ultimate') {
    battleState.enemyUltimate = 0;
    if (battleState.playerElement) {
      damage = Math.floor(damage * 1.3);
      clearElement('player');
      addLog('💥 敌人必杀命中！穿透元素！', 'crit');
    }
  }

  // 元素反应检查（打玩家）
  if (elementUsed) {
    const result = checkElementReaction(elementUsed, 'player', damage);
    if (result.reaction) {
      reactionInfo = result.reaction;
      damage = result.damage;

      const emojiMap = { '蒸发': '💨', '融化': '🔥', '冻结': '❄️', '感电': '⚡', '扩散·火': '🌪️', '扩散·冰': '🌪️', '扩散·水': '🌪️', '扩散·雷': '🌪️' };
      const emoji = emojiMap[reactionInfo.name] || '✨';

      if (result.extraEffects.length > 0) {
        result.extraEffects.forEach(ef => applySkillEffect(ef, 'player', true));
      }
      addLog(emoji + ' 敌人触发【' + reactionInfo.name + '】！伤害×' + reactionInfo.multiplier, 'element-advantage');
      if (result.clear) clearElement('player');
    } else {
      // 无反应，附着元素到玩家身上
      applyElement(elementUsed, 'player');
    }
  }

  // 玩家护盾减免
  const playerShield = battleState.playerBuffs.find(b => b.type === 'shield');
  if (playerShield) {
    damage = Math.floor(damage * (1 - (playerShield.reduction || 0.4)));
    addLog('🛡️ 你的护盾减免了' + ((playerShield.reduction || 0.4) * 100) + '%伤害', 'player-action');
  }

  // 敌人加速
  if (battleState.enemyBuffs.some(b => b.type === 'speed')) {
    damage = Math.floor(damage * 1.2);
  }

  // 敌人能量充能
  battleState.enemyEnergy = Math.min(100, battleState.enemyEnergy + (skill.energyGain || 10));
  battleState.enemyUltimate = Math.min(100, battleState.enemyUltimate + (skill.ultimateGain || 8));

  // 应用技能附加效果（敌人版本）
  if (skill.applyEffect && elementUsed && !reactionInfo) {
    if (skill.applyEffect.type === 'freeze') {
      if (Math.random() < 0.2) applySkillEffect(skill.applyEffect, 'player', true);
    } else if (skill.applyEffect.type === 'burn') {
      applySkillEffect(skill.applyEffect, 'player', true);
    } else if (skill.applyEffect.type === 'shock') {
      applySkillEffect(skill.applyEffect, 'player', true);
    } else if (skill.applyEffect.type === 'speed') {
      applySkillEffect(skill.applyEffect, 'enemy', false);
    } else if (skill.applyEffect.type === 'wet') {
      applySkillEffect(skill.applyEffect, 'player', true);
    }
  }

  // 扣玩家血
  battleState.playerHP = Math.max(0, battleState.playerHP - damage);

  // 伤害显示
  const displayType = reactionInfo ? 'element' : (isCrit ? 'crit' : 'normal');
  showDamage('player', damage, displayType, elementUsed);

  const logType = reactionInfo ? 'element-advantage' : (isCrit ? 'crit' : 'enemy-action');
  const eIcon = elementUsed ? (ELEMENT_EMOJI[elementUsed] || '') : '';
  addLog(eIcon + ' 敌人使用' + skill.name + '造成 ' + damage + ' 伤害！', logType);

  // 更新UI
  updateBattleUI();
  updateBuffsDisplay();
  updateElementDisplay();

  // 检查胜负
  if (battleState.playerHP <= 0) {
    setTimeout(() => showBattleResult(false), 800);
    return;
  }

  // 处理玩家身上的灼烧/感电伤害
  if (processBuffs(true, true)) {
    updateBattleUI();
    updateBuffsDisplay();
    if (battleState.playerHP <= 0) {
      setTimeout(() => showBattleResult(false), 800);
      return;
    }
  }

  setTimeout(() => endEnemyTurn(), 800);
}

function endEnemyTurn() {
  battleState.turn = 'player';
  updateSkillButtons();
}

function showBattleResult(isVictory) {
  battleState.gameOver = true;
  updateSkillButtons();

  if (isVictory) {
    battleState.streak++;
    const baseReward = 50;
    const streakBonus = battleState.streak * 10;
    const comboBonus = battleState.combo * 5;
    const totalReward = baseReward + streakBonus + comboBonus;

    gameState.coins += totalReward;
    saveGameData();
    updateUI();

    addLog('胜利！获得 ' + totalReward + ' 金币！（连击+' + comboBonus + ' 连胜+' + streakBonus + '）', 'victory');
    showBattleResultPopup(true, totalReward);
  } else {
    battleState.streak = 0;
    addLog('你被击败了...再试一次！', 'defeat');
    showBattleResultPopup(false, 0);
  }

  updateTurnDisplay();
}

function showBattleResultPopup(isVictory, reward) {
  const popup = document.createElement('div');
  popup.className = 'battle-result-popup';
  popup.innerHTML = `
    <div class="result-card ${isVictory ? 'victory' : 'defeat'}">
      <span class="result-emoji">${isVictory ? '🏆' : '💀'}</span>
      <div class="result-title">${isVictory ? '胜利！' : '失败'}</div>
      <div class="result-text">${isVictory ? '连胜 ' + battleState.streak + ' 场！' : '再接再厉！'}</div>
      ${isVictory ? '<div class="result-reward">🪙 +' + reward + ' 金币</div>' : ''}
      <button class="result-close-btn" onclick="this.closest('.battle-result-popup').remove()">继续</button>
    </div>
  `;
  document.body.appendChild(popup);
}

function initBattleEvents() {
  // 技能按钮事件
  document.querySelectorAll('.battle-skill-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const skill = btn.dataset.skill;
      if (skill === 'restart') {
        resetBattle();
      } else {
        playerAction(skill);
      }
    });

    // 悬停显示技能说明
    btn.addEventListener('mouseenter', () => {
      showSkillInfo(btn.dataset.skill);
    });

    btn.addEventListener('mouseleave', () => {
      if (battleEl['skill-info']) {
        battleEl['skill-info'].innerHTML = '<span class="skill-info-text">选择技能发起攻击！</span>';
      }
    });
  });
}
