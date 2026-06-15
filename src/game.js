const SAVE_KEY = "world-cup-commander-save";
const SAVE_VERSION = 4;
const FIELD = { w: 100, h: 64 };
const MATCH_MS = 5 * 60 * 1000;

const tactics = {
  press: {
    name: "高位逼抢",
    hotkey: "1",
    summary: "前场围抢，抢断更凶，体力消耗和身后风险升高。",
    attack: 8,
    defense: -2,
    speed: 2,
    control: 4,
    staminaDrain: 1.8,
    press: 1.55,
    risk: 1.25,
    passTempo: 1.12,
    shotBias: 0.02
  },
  counter: {
    name: "防守反击",
    hotkey: "2",
    summary: "阵型回收，夺回球后前锋高速前插。",
    attack: 3,
    defense: 10,
    speed: 12,
    control: -7,
    staminaDrain: 1.05,
    press: 0.82,
    risk: 0.86,
    passTempo: 1.38,
    shotBias: 0.04
  },
  allIn: {
    name: "全线压上",
    hotkey: "3",
    summary: "所有人向前，进球概率高，被反击也更痛。",
    attack: 18,
    defense: -15,
    speed: 5,
    control: -1,
    staminaDrain: 2.2,
    press: 1.28,
    risk: 1.65,
    passTempo: 1.22,
    shotBias: 0.1
  },
  hold: {
    name: "稳住控球",
    hotkey: "4",
    summary: "三角传递和横向接应，失误少，推进变慢。",
    attack: -4,
    defense: 3,
    speed: -2,
    control: 15,
    staminaDrain: 0.72,
    press: 0.72,
    risk: 0.68,
    passTempo: 0.76,
    shotBias: -0.03
  },
  joker: {
    name: "换上奇兵",
    hotkey: "5",
    summary: "核心球星自由跑动，短时间爆发特殊路线。",
    attack: 7,
    defense: -4,
    speed: 9,
    control: 2,
    staminaDrain: 1.42,
    press: 1.05,
    risk: 1.18,
    passTempo: 1.18,
    shotBias: 0.07,
    starBoost: 0.18
  }
};

const stars = [
  { id: "messi", name: "梅西", quality: "传说", attack: 96, defense: 38, speed: 83, control: 99, stamina: 82, star: 20, skill: "贴地弧线", diySkin: "classic-red-10" },
  { id: "ronaldo", name: "C 罗", quality: "传说", attack: 98, defense: 45, speed: 88, control: 85, stamina: 89, star: 20, skill: "逆风头槌", diySkin: "classic-red-7" },
  { id: "mbappe", name: "姆巴佩", quality: "传说", attack: 92, defense: 42, speed: 99, control: 87, stamina: 84, star: 18, skill: "闪电单刀", diySkin: "classic-red-9" },
  { id: "neymar", name: "内马尔", quality: "史诗", attack: 89, defense: 36, speed: 88, control: 95, stamina: 76, star: 16, skill: "彩虹摆脱", diySkin: "classic-red-11" },
  { id: "modric", name: "莫德里奇", quality: "史诗", attack: 80, defense: 72, speed: 74, control: 95, stamina: 86, star: 13, skill: "外脚背直塞", diySkin: "classic-red-8" },
  { id: "van-dijk", name: "范戴克", quality: "史诗", attack: 62, defense: 95, speed: 77, control: 76, stamina: 86, star: 12, skill: "防线统帅", diySkin: "classic-red-4" },
  { id: "kane", name: "凯恩", quality: "史诗", attack: 92, defense: 55, speed: 70, control: 83, stamina: 82, star: 12, skill: "支点轰门", diySkin: "classic-red-9b" },
  { id: "son", name: "孙兴慜", quality: "史诗", attack: 88, defense: 52, speed: 92, control: 83, stamina: 84, star: 14, skill: "反击远角", diySkin: "classic-red-7b" },
  { id: "casemiro", name: "卡塞米罗", quality: "普通", attack: 68, defense: 88, speed: 66, control: 76, stamina: 84, star: 8, skill: "中场扫荡", diySkin: "classic-red-5" },
  { id: "alisson", name: "阿利松", quality: "普通", attack: 35, defense: 92, speed: 66, control: 72, stamina: 82, star: 9, skill: "门线神扑", diySkin: "keeper-yellow" },
  { id: "saka", name: "萨卡", quality: "普通", attack: 83, defense: 61, speed: 87, control: 85, stamina: 84, star: 8, skill: "边路内切", diySkin: "classic-red-11b" },
  { id: "tom-cat", name: "汤姆猫", quality: "专属", attack: 94, defense: 50, speed: 88, control: 89, stamina: 86, star: 23, skill: "糊脸进球", diySkin: "tom-cat" }
];

const levels = [
  { id: "street", level: "入围赛", name: "街区旋风队", power: 52, style: "press", attack: 55, defense: 45, speed: 60, control: 45, stamina: 68, star: 4 },
  { id: "harbor", level: "小组赛", name: "港湾铁卫队", power: 61, style: "defense", attack: 56, defense: 72, speed: 54, control: 58, stamina: 72, star: 5 },
  { id: "andes", level: "十六强", name: "安第斯高原队", power: 68, style: "stamina", attack: 66, defense: 66, speed: 63, control: 67, stamina: 86, star: 7 },
  { id: "metro", level: "八强", name: "都会控球队", power: 75, style: "possession", attack: 73, defense: 68, speed: 70, control: 84, stamina: 78, star: 9 },
  { id: "nord", level: "半决赛资格战", name: "北境反击队", power: 81, style: "counter", attack: 79, defense: 76, speed: 89, control: 69, stamina: 82, star: 11 },
  { id: "galaxy", level: "半决赛", name: "银河全明星", power: 88, style: "star", attack: 91, defense: 78, speed: 86, control: 87, stamina: 84, star: 18 },
  { id: "dynasty", level: "决赛", name: "王朝冠军队", power: 94, style: "chaos", attack: 94, defense: 91, speed: 87, control: 88, stamina: 90, star: 20 }
];

const baseFormation = [
  { role: "GK", n: 1, x: 7, y: 32 },
  { role: "LB", n: 3, x: 19, y: 12 },
  { role: "CB", n: 4, x: 22, y: 25 },
  { role: "CB", n: 5, x: 22, y: 39 },
  { role: "RB", n: 2, x: 19, y: 52 },
  { role: "DM", n: 6, x: 37, y: 32 },
  { role: "LM", n: 11, x: 42, y: 16 },
  { role: "CM", n: 8, x: 48, y: 44 },
  { role: "RM", n: 7, x: 55, y: 23 },
  { role: "AM", n: 10, x: 60, y: 35 },
  { role: "ST", n: 9, x: 69, y: 32 }
];

const app = document.querySelector("#app");
let save = loadSave();
let state = {
  screen: "hub",
  selectedStar: save.club.captain,
  selectedTactic: "hold",
  match: null,
  raf: 0,
  lastTs: 0,
  dirtyUi: true
};

renderApp();
startRenderLoop();

function createSave() {
  return {
    version: SAVE_VERSION,
    playerId: randomId(),
    updatedAt: Date.now(),
    profile: { energy: 5, lastEnergyAt: todayKey(), dailyShareAt: "" },
    club: {
      captain: "messi",
      unlockedPlayers: ["messi", "casemiro", "saka", "alisson"],
      training: { attack: 0, defense: 0, speed: 0, control: 0, stamina: 0, star: 0 },
      skins: {},
      animations: {}
    },
    campaign: { stage: 0, trophies: 0, reputation: 0, defeated: [], pointsToday: 0, pointsDate: todayKey() },
    gallery: { players: ["messi", "casemiro", "saka", "alisson"], victories: [], moments: [], achievements: [] },
    stats: { matches: 0, wins: 0, goals: 0, starGoals: 0, tackles: 0, passes: 0 },
    telemetry: []
  };
}

function migrate(raw) {
  const fresh = createSave();
  const next = {
    ...fresh,
    ...raw,
    profile: { ...fresh.profile, ...(raw.profile || {}) },
    club: { ...fresh.club, ...(raw.club || {}) },
    campaign: { ...fresh.campaign, ...(raw.campaign || {}) },
    gallery: { ...fresh.gallery, ...(raw.gallery || {}) },
    stats: { ...fresh.stats, ...(raw.stats || {}) },
    telemetry: raw.telemetry || []
  };
  if (!next.club.training) next.club.training = fresh.club.training;
  if (!next.club.skins) next.club.skins = {};
  if (!next.club.animations) next.club.animations = {};
  if (!next.club.unlockedPlayers?.length) next.club.unlockedPlayers = fresh.club.unlockedPlayers;
  if (!next.gallery.players) next.gallery.players = [...next.club.unlockedPlayers];
  next.version = SAVE_VERSION;
  return next;
}

function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    return raw ? migrate(JSON.parse(raw)) : createSave();
  } catch {
    return createSave();
  }
}

function persist() {
  save.updatedAt = Date.now();
  localStorage.setItem(SAVE_KEY, JSON.stringify(save));
}

function track(name, payload = {}) {
  save.telemetry.push({ name, payload, at: Date.now(), schema: 2 });
  if (save.telemetry.length > 120) save.telemetry = save.telemetry.slice(-120);
  persist();
}

function renderApp() {
  refreshDaily();
  const current = levels[save.campaign.stage] || levels[0];
  app.innerHTML = `
    <div class="game-shell">
      <section class="stadium">
        <canvas id="matchCanvas" width="1536" height="960" aria-label="像素足球比赛画面"></canvas>
        <canvas id="miniCanvas" width="260" height="132" aria-label="小地图"></canvas>
        <div id="banner" class="banner hidden"></div>
      </section>
      <aside class="coach-panel">
        <div class="panel-head">
          <div>
            <p class="eyebrow">${current.level}</p>
            <h1>大力神杯指挥官</h1>
          </div>
          <button class="pixel-btn compact" data-action="collection">图鉴</button>
        </div>

        <div class="save-strip">
          <span>体力 ${save.profile.energy}/5</span>
          <span>声望 ${save.campaign.reputation}</span>
          <span>奖杯 ${save.campaign.trophies}</span>
        </div>

        <div class="panel-block">
          <h2>下一战：${current.name}</h2>
          <p>${styleText(current.style)} · 战力 ${current.power}</p>
          <div class="button-row">
            <button class="pixel-btn primary" data-action="start" ${save.profile.energy <= 0 ? "disabled" : ""}>开始 5 分钟比赛</button>
            <button class="pixel-btn" data-action="share">每日分享抽球员</button>
          </div>
        </div>

        <div class="panel-block">
          <h2>核心球星</h2>
          <div class="star-select">
            ${save.club.unlockedPlayers.map(id => starButton(id)).join("")}
          </div>
        </div>

        <div class="panel-block">
          <h2>实时指令</h2>
          <p class="hint">快捷键 1-5。指令会改变小人的跑位、抢断、传球节奏、射门倾向和体力消耗。</p>
          <div class="tactic-grid">
            ${Object.entries(tactics).map(([id, tactic]) => tacticButton(id, tactic)).join("")}
          </div>
        </div>

        <div class="panel-block">
          <h2>属性反馈</h2>
          <div id="statReadout" class="stat-readout"></div>
        </div>

        <div class="panel-block">
          <h2>比赛记录</h2>
          <div id="matchLog" class="match-log"></div>
        </div>
      </aside>
    </div>
  `;
  bindUi();
  syncUi();
}

function starButton(id) {
  const star = getStar(id);
  const active = state.selectedStar === id ? "active" : "";
  return `
    <button class="star-card ${active}" data-action="star" data-id="${id}">
      <strong>${star.name}</strong>
      <span>${star.quality} · ${star.skill}</span>
    </button>
  `;
}

function tacticButton(id, tactic) {
  const active = state.selectedTactic === id ? "active" : "";
  return `
    <button class="tactic-card ${active}" data-action="tactic" data-id="${id}">
      <b>${tactic.hotkey}</b>
      <strong>${tactic.name}</strong>
      <span>${tactic.summary}</span>
    </button>
  `;
}

function bindUi() {
  app.onclick = event => {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    const action = button.dataset.action;
    if (action === "start") startMatch();
    if (action === "tactic") chooseTactic(button.dataset.id);
    if (action === "star") chooseStar(button.dataset.id);
    if (action === "share") dailyShare();
    if (action === "collection") showCollection();
    if (action === "close-modal") closeModal();
    if (action === "reset-match") endMatch(false, "主动结束了本场比赛。");
  };

  window.onkeydown = event => {
    const found = Object.entries(tactics).find(([, tactic]) => tactic.hotkey === event.key);
    if (found) chooseTactic(found[0]);
    if (event.code === "Space" && !state.match) startMatch();
  };
}

function startMatch() {
  if (save.profile.energy <= 0) {
    showModal("体力不足", "每日体力会恢复。后续可以接门票、广告恢复或运营活动。");
    return;
  }
  save.profile.energy -= 1;
  save.club.captain = state.selectedStar;
  const opponent = levels[save.campaign.stage] || levels[0];
  state.match = createMatch(opponent);
  state.screen = "match";
  state.selectedTactic = "hold";
  track("match_start", { opponent: opponent.id, star: state.selectedStar });
  persist();
  showBanner("开球");
  publishDebugState();
  syncUi();
}

function createMatch(opponent) {
  const redStats = teamStats();
  const whiteStats = {
    attack: opponent.attack,
    defense: opponent.defense,
    speed: opponent.speed,
    control: opponent.control,
    stamina: opponent.stamina,
    star: opponent.star
  };
  const red = baseFormation.map((slot, index) => makePlayer(slot, "red", redStats, index));
  const white = baseFormation.map((slot, index) => makePlayer({ ...slot, x: 100 - slot.x }, "white", whiteStats, index));
  const kickoff = red.find(p => p.role === "AM") || red[9];
  const match = {
    opponent,
    red,
    white,
    elapsed: 0,
    score: { red: 0, white: 0 },
    ball: { x: kickoff.x + 1.5, y: kickoff.y, vx: 0, vy: 0, owner: kickoff, passTarget: null, lastTeam: "red" },
    possession: { red: 0, white: 0 },
    tactic: "hold",
    opponentTactic: opponentTactic(opponent.style),
    log: [`比赛开始。你选择 ${getStar(state.selectedStar).name} 作为核心。`],
    flash: "",
    freeze: 0,
    finished: false,
    highlight: 0,
    lastGoalAt: 0,
    commandUntil: 0
  };
  kickoff.hasBall = true;
  return match;
}

function makePlayer(slot, side, team, index) {
  const mirror = side === "white" ? -1 : 1;
  return {
    id: `${side}-${slot.n}`,
    side,
    number: slot.n,
    role: slot.role,
    baseX: slot.x,
    baseY: slot.y,
    x: slot.x,
    y: slot.y,
    vx: 0,
    vy: 0,
    targetX: slot.x,
    targetY: slot.y,
    attack: team.attack + roleMod(slot.role, "attack"),
    defense: team.defense + roleMod(slot.role, "defense"),
    speed: team.speed + roleMod(slot.role, "speed"),
    control: team.control + roleMod(slot.role, "control"),
    stamina: team.stamina,
    star: team.star + (slot.n === 10 || slot.n === 9 ? 8 : 0),
    energy: 1,
    hasBall: false,
    cooldown: Math.random() * 0.7,
    anim: 0,
    dir: mirror
  };
}

function roleMod(role, stat) {
  const table = {
    GK: { attack: -42, defense: 28, speed: -7, control: -4 },
    CB: { attack: -14, defense: 16, speed: -4, control: -2 },
    LB: { attack: -5, defense: 8, speed: 6, control: 2 },
    RB: { attack: -5, defense: 8, speed: 6, control: 2 },
    DM: { attack: -4, defense: 11, speed: 0, control: 7 },
    CM: { attack: 4, defense: 4, speed: 1, control: 10 },
    LM: { attack: 7, defense: 0, speed: 10, control: 5 },
    RM: { attack: 7, defense: 0, speed: 10, control: 5 },
    AM: { attack: 13, defense: -4, speed: 4, control: 12 },
    ST: { attack: 18, defense: -10, speed: 7, control: 5 }
  };
  return table[role]?.[stat] || 0;
}

function chooseStar(id) {
  state.selectedStar = id;
  save.club.captain = id;
  persist();
  renderApp();
}

function chooseTactic(id) {
  if (!tactics[id]) return;
  state.selectedTactic = id;
  if (state.match && !state.match.finished) {
    state.match.tactic = id;
    state.match.commandUntil = state.match.elapsed + 14000;
    state.match.log.unshift(`指令：${tactics[id].name}。${tactics[id].summary}`);
    showBanner(tactics[id].name);
    track("command", { tactic: id, minute: matchMinute(state.match) });
  }
  syncUi();
}

function teamStats() {
  const captain = getStar(state.selectedStar);
  const training = save.club.training;
  return {
    attack: 58 + captain.attack * 0.34 + training.attack,
    defense: 58 + captain.defense * 0.22 + training.defense,
    speed: 58 + captain.speed * 0.25 + training.speed,
    control: 58 + captain.control * 0.32 + training.control,
    stamina: 68 + captain.stamina * 0.16 + training.stamina,
    star: 8 + captain.star + training.star
  };
}

function startRenderLoop() {
  const tick = ts => {
    const dt = Math.min(0.04, (ts - state.lastTs) / 1000 || 0.016);
    state.lastTs = ts;
    if (state.match && !state.match.finished) updateMatch(state.match, dt);
    draw();
    state.raf = requestAnimationFrame(tick);
  };
  state.raf = requestAnimationFrame(tick);
}

function updateMatch(match, dt) {
  if (match.freeze > 0) {
    match.freeze -= dt;
    if (match.freeze <= 0) kickoff(match);
    return;
  }
  match.elapsed += dt * 1000;
  match.possession[match.ball.lastTeam] += dt;
  if (match.elapsed >= MATCH_MS) {
    endMatch(match.score.red >= match.score.white, "终场哨响。");
    return;
  }

  updateTeam(match, "red", dt);
  updateTeam(match, "white", dt);
  updateBall(match, dt);
  checkTackles(match, dt);
  publishDebugState();
  syncLiveReadouts(match);
}

function updateTeam(match, side, dt) {
  const team = side === "red" ? match.red : match.white;
  const tacticId = side === "red" ? match.tactic : match.opponentTactic;
  const tactic = tactics[tacticId] || tactics.hold;
  const hasBall = match.ball.owner?.side === side;
  for (const player of team) {
    setPlayerTarget(match, player, tactic, hasBall);
    movePlayer(player, tactic, dt);
    if (player.hasBall) updateOwnerDecision(match, player, tactic, dt);
  }
}

function setPlayerTarget(match, player, tactic, teamHasBall) {
  const sign = player.side === "red" ? 1 : -1;
  const towardGoal = player.side === "red" ? 100 : 0;
  const ball = match.ball;
  let x = player.baseX;
  let y = player.baseY;

  if (player.side === "white") x = 100 - (100 - player.baseX);
  const ballInfluence = clamp((ball.x - 50) * 0.26, -13, 13);
  x += player.side === "red" ? ballInfluence : ballInfluence;

  if (teamHasBall) {
    x += sign * tactic.attack * 0.34;
    if (tactic === tactics.hold) y += (player.number % 2 === 0 ? -1 : 1) * 4;
    if (tactic === tactics.counter && ["LM", "RM", "AM", "ST"].includes(player.role)) x += sign * 11;
    if (tactic === tactics.allIn && player.role !== "GK") x += sign * 17;
    if (tactic === tactics.joker && [9, 10, 11].includes(player.number)) {
      x += sign * 15;
      y += Math.sin(match.elapsed / 380 + player.number) * 8;
    }
    if (player.hasBall) {
      x = player.x + sign * (tactic === tactics.hold ? 3.2 : 5.6);
      y = player.y + Math.sin(match.elapsed / 520) * 2;
    }
  } else {
    const distanceToBall = dist(player.x, player.y, ball.x, ball.y);
    const shouldPress = distanceToBall < 18 + tactic.press * 8 && player.role !== "GK";
    if (shouldPress) {
      x = ball.x - sign * 1.4;
      y = ball.y;
    } else {
      x -= sign * (tactic === tactics.counter ? 10 : 4);
      y += clamp(ball.y - player.y, -8, 8) * 0.35;
    }
    if (tactic === tactics.press && player.role !== "GK") x += sign * 10;
  }

  if (player.role === "GK") {
    x = player.side === "red" ? 6.2 : 93.8;
    y = clamp(ball.y, 22, 42);
  }
  if (player.side === "red") {
    player.targetX = clamp(x, player.role === "GK" ? 4 : 5, 95);
  } else {
    player.targetX = clamp(x, 5, player.role === "GK" ? 96 : 95);
  }
  player.targetY = clamp(y, 5, 59);
  if (player.hasBall) {
    player.targetX = clamp(player.targetX, 4, 96);
    player.targetY = clamp(player.targetY, 6, 58);
  }
  if (Math.abs(player.targetX - towardGoal) < 11 && player.role !== "GK") {
    player.targetY = clamp(player.targetY, 18, 46);
  }
}

function movePlayer(player, tactic, dt) {
  const dx = player.targetX - player.x;
  const dy = player.targetY - player.y;
  const d = Math.hypot(dx, dy) || 1;
  const fatigue = 0.56 + player.energy * 0.44;
  const maxSpeed = (7.8 + player.speed * 0.065 + tactic.speed * 0.05) * fatigue;
  const accel = Math.min(d, maxSpeed * dt);
  player.vx = (dx / d) * accel / Math.max(dt, 0.001);
  player.vy = (dy / d) * accel / Math.max(dt, 0.001);
  player.x += (dx / d) * accel;
  player.y += (dy / d) * accel;
  player.x = clamp(player.x, 2.5, 97.5);
  player.y = clamp(player.y, 3.5, 60.5);
  player.anim += dt * (d > 0.3 ? 9 : 2);
  player.energy = clamp(player.energy - dt * 0.0022 * tactic.staminaDrain * (d > 0.8 ? 1 : 0.35), 0.22, 1);
  if (Math.abs(player.vx) > 0.01) player.dir = Math.sign(player.vx);
}

function updateOwnerDecision(match, owner, tactic, dt) {
  owner.cooldown -= dt * tactic.passTempo;
  const sign = owner.side === "red" ? 1 : -1;
  const goalX = owner.side === "red" ? 100 : 0;
  const goalDistance = Math.abs(goalX - owner.x);
  const pressure = nearestOpponent(match, owner).distance;
  const inShotZone = goalDistance < 19 && owner.y > 16 && owner.y < 48;
  const panic = pressure < 4.2;
  if (owner.cooldown > 0) return;

  const shootChance = (inShotZone ? 0.46 : 0.04) + tactic.shotBias + owner.attack * 0.0015 + (panic ? 0.03 : 0);
  if (Math.random() < shootChance && owner.role !== "GK") {
    attemptShot(match, owner, tactic);
    owner.cooldown = 0.8 + Math.random() * 0.4;
    return;
  }

  const passChance = panic ? 0.78 : tactic === tactics.hold ? 0.54 : 0.34;
  if (Math.random() < passChance) {
    const target = pickPassTarget(match, owner, tactic);
    if (target) {
      startPass(match, owner, target, tactic);
      owner.cooldown = 0.55 + Math.random() * 0.55;
    }
  } else {
    owner.cooldown = 0.35 + Math.random() * 0.5;
  }
}

function pickPassTarget(match, owner, tactic) {
  const team = owner.side === "red" ? match.red : match.white;
  const sign = owner.side === "red" ? 1 : -1;
  const candidates = team
    .filter(p => p !== owner && p.role !== "GK")
    .map(p => {
      const forward = (p.x - owner.x) * sign;
      const spacing = dist(owner.x, owner.y, p.x, p.y);
      const pressure = nearestOpponent(match, p).distance;
      let score = pressure * 1.9 - Math.abs(spacing - 18) * 0.4 + p.control * 0.08;
      if (tactic === tactics.counter) score += forward * 1.2;
      if (tactic === tactics.hold) score -= Math.max(0, forward - 16) * 0.6;
      if (tactic === tactics.allIn) score += forward * 0.55;
      if (p.number === 10 || p.number === 9) score += 4;
      return { p, score };
    })
    .sort((a, b) => b.score - a.score);
  return candidates[0]?.p;
}

function startPass(match, owner, target, tactic) {
  owner.hasBall = false;
  match.ball.owner = null;
  match.ball.passTarget = target;
  const dx = target.x - owner.x;
  const dy = target.y - owner.y;
  const d = Math.hypot(dx, dy) || 1;
  const power = 34 + tactic.passTempo * 8;
  const error = (100 - owner.control - tactic.control) * 0.006 * tactic.risk;
  match.ball.vx = (dx / d) * power + rand(-error, error) * 8;
  match.ball.vy = (dy / d) * power + rand(-error, error) * 8;
  match.ball.lastTeam = owner.side;
  save.stats.passes += owner.side === "red" ? 1 : 0;
}

function attemptShot(match, shooter, tactic) {
  shooter.hasBall = false;
  match.ball.owner = null;
  match.ball.passTarget = null;
  const sign = shooter.side === "red" ? 1 : -1;
  const keeper = (shooter.side === "red" ? match.white : match.red).find(p => p.role === "GK");
  const goalX = shooter.side === "red" ? 99.5 : 0.5;
  const goalY = 32 + rand(-7.5, 7.5);
  const distanceBonus = clamp((25 - Math.abs(goalX - shooter.x)) / 25, 0, 1) * 0.22;
  const star = getStar(state.selectedStar);
  const isStarShot = shooter.side === "red" && (shooter.number === 10 || shooter.number === 9) && Math.random() < 0.22 + shooter.star * 0.01 + (tactic.starBoost || 0);
  let chance = 0.11 + distanceBonus + (shooter.attack - keeper.defense) * 0.0026 + tactic.shotBias;
  chance += shooter.energy * 0.05;
  if (isStarShot) chance += 0.2;
  if (star.id === "tom-cat" && shooter.side === "red" && Math.abs(goalX - shooter.x) < 15 && nearestOpponent(match, shooter).distance < 5) chance += 0.35;
  chance = clamp(chance, 0.04, 0.76);

  match.ball.x = shooter.x + sign * 2;
  match.ball.y = shooter.y;
  match.ball.vx = sign * (48 + shooter.attack * 0.08);
  match.ball.vy = (goalY - shooter.y) * 1.8;
  match.ball.lastTeam = shooter.side;
  match.highlight = 0.7;

  if (Math.random() < chance) {
    const label = isStarShot ? `${star.name}触发「${star.skill}」破门！` : `${teamName(shooter.side)} ${shooter.number} 号射门得分！`;
    scoreGoal(match, shooter.side, label, isStarShot);
  } else {
    const saveText = `${teamName(otherSide(shooter.side))} 门将完成扑救。`;
    match.log.unshift(saveText);
    setTimeout(() => {
      if (!state.match || state.match.finished || state.match.freeze > 0) return;
      giveBall(match, keeper);
    }, 420);
  }
}

function scoreGoal(match, side, text, starGoal) {
  match.score[side] += 1;
  match.freeze = 2.1;
  match.lastGoalAt = match.elapsed;
  match.log.unshift(text);
  match.flash = side === "red" ? "进球！" : "失球";
  showBanner(side === "red" ? "GOAL!" : "CONCEDED");
  if (side === "red") {
    save.stats.goals += 1;
    if (starGoal) {
      save.stats.starGoals += 1;
      unlock(save.gallery.moments, text);
    }
  }
  track("goal", { side, minute: matchMinute(match), score: `${match.score.red}-${match.score.white}`, starGoal });
}

function kickoff(match) {
  for (const p of [...match.red, ...match.white]) p.hasBall = false;
  const side = match.score.red >= match.score.white ? "white" : "red";
  const team = side === "red" ? match.red : match.white;
  const player = team.find(p => p.role === "AM") || team[9];
  player.x = side === "red" ? 48 : 52;
  player.y = 32;
  giveBall(match, player);
  match.freeze = 0;
  match.flash = "";
}

function updateBall(match, dt) {
  const ball = match.ball;
  if (ball.owner) {
    ball.x = ball.owner.x + ball.owner.dir * 1.3;
    ball.y = ball.owner.y + 0.7;
    ball.vx = ball.owner.vx;
    ball.vy = ball.owner.vy;
    return;
  }
  ball.x += ball.vx * dt;
  ball.y += ball.vy * dt;
  ball.vx *= Math.pow(0.22, dt);
  ball.vy *= Math.pow(0.22, dt);
  ball.x = clamp(ball.x, 0.7, 99.3);
  ball.y = clamp(ball.y, 1.5, 62.5);

  if (ball.passTarget && dist(ball.x, ball.y, ball.passTarget.x, ball.passTarget.y) < 2.4) {
    const intercept = nearestOpponent(match, ball.passTarget);
    const receiverChance = clamp(0.62 + ball.passTarget.control * 0.004 - Math.max(0, 4.5 - intercept.distance) * 0.08, 0.2, 0.95);
    giveBall(match, Math.random() < receiverChance ? ball.passTarget : intercept.player);
    ball.passTarget = null;
    return;
  }

  const all = [...match.red, ...match.white].filter(p => p.role !== "GK" || dist(p.x, p.y, ball.x, ball.y) < 8);
  const nearest = all.map(p => ({ p, d: dist(p.x, p.y, ball.x, ball.y) })).sort((a, b) => a.d - b.d)[0];
  if (nearest && nearest.d < 1.8 + nearest.p.control * 0.012) giveBall(match, nearest.p);
}

function giveBall(match, player) {
  for (const p of [...match.red, ...match.white]) p.hasBall = false;
  player.hasBall = true;
  player.cooldown = 0.25 + Math.random() * 0.5;
  match.ball.owner = player;
  match.ball.passTarget = null;
  match.ball.lastTeam = player.side;
  match.ball.vx = 0;
  match.ball.vy = 0;
}

function checkTackles(match, dt) {
  const owner = match.ball.owner;
  if (!owner || match.freeze > 0) return;
  const opponent = nearestOpponent(match, owner);
  if (opponent.distance > 2.55) return;
  const defender = opponent.player;
  const ownerTactic = owner.side === "red" ? tactics[match.tactic] : tactics[match.opponentTactic];
  const defenderTactic = defender.side === "red" ? tactics[match.tactic] : tactics[match.opponentTactic];
  let chance = (defender.defense - owner.control) * 0.0025 + defenderTactic.press * 0.055 - ownerTactic.control * 0.001;
  chance *= dt * 5.8;
  chance = clamp(chance, 0.005, 0.18);
  if (Math.random() < chance) {
    giveBall(match, defender);
    match.log.unshift(`${teamName(defender.side)} ${defender.number} 号抢断成功。`);
    if (defender.side === "red") save.stats.tackles += 1;
  }
}

function endMatch(won, reason) {
  const match = state.match;
  if (!match || match.finished) return;
  match.finished = true;
  const finalWon = match.score.red > match.score.white || (match.score.red === match.score.white && won);
  save.stats.matches += 1;
  if (finalWon) {
    save.stats.wins += 1;
    const opponent = match.opponent;
    if (!save.campaign.defeated.includes(opponent.id)) {
      save.campaign.defeated.push(opponent.id);
      save.gallery.victories.push({ id: opponent.id, name: opponent.name, at: Date.now() });
      const reward = drawPlayer();
      if (reward && !save.club.unlockedPlayers.includes(reward.id)) {
        unlock(save.club.unlockedPlayers, reward.id);
        unlock(save.gallery.players, reward.id);
        match.log.unshift(`首胜奖励：${reward.name} 加入球队。`);
      }
    }
    save.campaign.reputation += 80 + match.score.red * 20;
    if (save.campaign.stage < levels.length - 1) save.campaign.stage += 1;
    else {
      save.campaign.trophies += 1;
      save.campaign.stage = 0;
      unlock(save.gallery.achievements, "捧起大力神杯");
    }
  } else {
    save.campaign.reputation += 20 + match.score.red * 10;
  }
  track("match_finish", { won: finalWon, score: `${match.score.red}-${match.score.white}` });
  persist();
  showModal(
    finalWon ? "比赛胜利" : "比赛结束",
    `${reason} 最终比分 RED ${match.score.red} - ${match.score.white} WHITE。${finalWon ? "下一层已解锁，球员和训练会保留。" : "属性和战术选择已经影响了整场模拟，下次可以换打法。"}`
  );
  renderApp();
}

function draw() {
  const canvas = document.querySelector("#matchCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingEnabled = false;
  drawScene(ctx, canvas.width, canvas.height);
  const mini = document.querySelector("#miniCanvas");
  if (mini) drawMini(mini.getContext("2d"), mini.width, mini.height);
}

function drawScene(ctx, width, height) {
  const top = 118;
  const margin = 36;
  const field = { x: margin, y: top + 34, w: width - margin * 2, h: height - top - 78 };
  ctx.clearRect(0, 0, width, height);
  drawScoreHeader(ctx, width, top);
  drawCrowd(ctx, width, top + 2);
  drawField(ctx, field);
  const match = state.match || previewMatch();
  const players = [...match.red, ...match.white].sort((a, b) => a.y - b.y);
  for (const p of players) drawPixelPlayer(ctx, field, p);
  drawBall(ctx, field, match.ball);
  if (!state.match) drawAttractText(ctx, field);
  if (match.highlight > 0) {
    ctx.fillStyle = `rgba(255, 235, 95, ${match.highlight * 0.16})`;
    ctx.fillRect(field.x, field.y, field.w, field.h);
    match.highlight -= 0.02;
  }
}

function drawScoreHeader(ctx, width, top) {
  const match = state.match;
  ctx.fillStyle = "#050505";
  ctx.fillRect(0, 0, width, top);
  ctx.font = "42px 'Courier New', monospace";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#ff3b25";
  ctx.fillText("RED", 84, 54);
  ctx.fillStyle = "#f4f4f4";
  const red = match ? match.score.red : 0;
  const white = match ? match.score.white : 0;
  ctx.fillText(`${red} - ${white}`, 212, 54);
  ctx.fillText("WHITE", 374, 54);
  ctx.fillStyle = "#ffd325";
  ctx.fillText("1ST", 660, 54);
  ctx.fillStyle = "#f4f4f4";
  ctx.fillText(clockText(match), 762, 54);
}

function drawCrowd(ctx, width, y) {
  ctx.fillStyle = "#1c1c1c";
  ctx.fillRect(0, y, width, 36);
  const shirts = ["#ffffff", "#ff3b25", "#2b8cff", "#ffd325", "#31b65a", "#111111"];
  for (let x = 0; x < width; x += 15) {
    const shirt = shirts[(x / 15) % shirts.length | 0];
    ctx.fillStyle = "#f3bd76";
    ctx.fillRect(x + 5, y + 6, 5, 5);
    ctx.fillStyle = "#111";
    ctx.fillRect(x + 4, y + 2, 7, 4);
    ctx.fillStyle = shirt;
    ctx.fillRect(x + 3, y + 12, 9, 10);
    ctx.fillStyle = "#d58b3a";
    ctx.fillRect(x + 3, y + 23, 3, 8);
    ctx.fillRect(x + 9, y + 23, 3, 8);
  }
}

function drawField(ctx, f) {
  ctx.fillStyle = "#48a91d";
  ctx.fillRect(f.x, f.y, f.w, f.h);
  for (let i = 0; i < 12; i++) {
    ctx.fillStyle = i % 2 ? "rgba(22, 130, 20, 0.22)" : "rgba(148, 221, 63, 0.12)";
    ctx.fillRect(f.x + (f.w / 12) * i, f.y, f.w / 12, f.h);
  }
  ctx.fillStyle = "rgba(31, 111, 18, 0.26)";
  for (let i = 0; i < 950; i++) {
    const x = f.x + seededNoise(i, 31) * f.w;
    const y = f.y + seededNoise(i, 97) * f.h;
    ctx.fillRect(x, y, 2, 2);
  }
  ctx.strokeStyle = "#f2fff0";
  ctx.lineWidth = 4;
  ctx.strokeRect(f.x + 2, f.y + 2, f.w - 4, f.h - 4);
  line(ctx, f.x + f.w / 2, f.y, f.x + f.w / 2, f.y + f.h);
  ctx.beginPath();
  ctx.arc(f.x + f.w / 2, f.y + f.h / 2, f.h * 0.105, 0, Math.PI * 2);
  ctx.stroke();
  drawBox(ctx, f, "left");
  drawBox(ctx, f, "right");
  drawGoal(ctx, f, "left");
  drawGoal(ctx, f, "right");
  drawCornerFlags(ctx, f);
}

function drawBox(ctx, f, side) {
  const left = side === "left";
  const x = left ? f.x : f.x + f.w;
  const sign = left ? 1 : -1;
  ctx.strokeRect(x, f.y + f.h * 0.22, sign * f.w * 0.092, f.h * 0.56);
  ctx.strokeRect(x, f.y + f.h * 0.35, sign * f.w * 0.038, f.h * 0.3);
  ctx.beginPath();
  ctx.arc(x + sign * f.w * 0.091, f.y + f.h / 2, f.h * 0.09, -Math.PI / 2, Math.PI / 2, !left);
  ctx.stroke();
}

function drawGoal(ctx, f, side) {
  const left = side === "left";
  const x = left ? f.x - 28 : f.x + f.w;
  const y = f.y + f.h * 0.43;
  ctx.strokeStyle = "#f2fff0";
  ctx.lineWidth = 4;
  ctx.strokeRect(x, y, 28, f.h * 0.14);
  ctx.lineWidth = 1;
  for (let i = 0; i < 6; i++) line(ctx, x, y + i * 13, x + 28, y + i * 13);
  for (let i = 0; i < 4; i++) line(ctx, x + i * 8, y, x + i * 8, y + f.h * 0.14);
}

function drawCornerFlags(ctx, f) {
  for (const [x, y] of [[f.x, f.y], [f.x + f.w, f.y], [f.x, f.y + f.h], [f.x + f.w, f.y + f.h]]) {
    ctx.fillStyle = "#f2fff0";
    ctx.fillRect(x - 2, y - 2, 4, 28);
    ctx.fillStyle = "#e33021";
    ctx.fillRect(x, y - 2, x < f.x + f.w / 2 ? 14 : -14, 9);
  }
}

function drawPixelPlayer(ctx, f, p) {
  const px = f.x + (p.x / FIELD.w) * f.w;
  const py = f.y + (p.y / FIELD.h) * f.h;
  const scale = p.role === "GK" ? 3.2 : 3;
  const bob = Math.sin(p.anim) * 1.4;
  const shirt = p.side === "red" ? "#e83426" : "#f5f5e8";
  const trim = p.side === "red" ? "#ffffff" : "#111111";
  const shorts = p.side === "red" ? "#111111" : "#f5f5e8";
  const keeper = p.role === "GK";
  ctx.save();
  ctx.translate(px, py + bob);
  ctx.fillStyle = "rgba(0,0,0,.28)";
  ctx.fillRect(-9 * scale, 10 * scale, 18 * scale, 3 * scale);
  ctx.fillStyle = "#0d0d0d";
  ctx.fillRect(-5 * scale, -16 * scale, 10 * scale, 7 * scale);
  ctx.fillStyle = "#f2b36d";
  ctx.fillRect(-4 * scale, -10 * scale, 8 * scale, 8 * scale);
  ctx.fillStyle = keeper ? (p.side === "red" ? "#ffd12f" : "#2c8fff") : shirt;
  ctx.fillRect(-6 * scale, -2 * scale, 12 * scale, 12 * scale);
  ctx.fillStyle = trim;
  ctx.fillRect(-2 * scale, 2 * scale, 4 * scale, 5 * scale);
  ctx.fillStyle = shorts;
  ctx.fillRect(-5 * scale, 10 * scale, 4 * scale, 6 * scale);
  ctx.fillRect(1 * scale, 10 * scale, 4 * scale, 6 * scale);
  ctx.fillStyle = "#111";
  ctx.fillRect(-6 * scale, 16 * scale, 5 * scale, 2 * scale);
  ctx.fillRect(1 * scale, 16 * scale, 5 * scale, 2 * scale);
  ctx.fillStyle = "#f2b36d";
  ctx.fillRect(-8 * scale, 1 * scale, 2 * scale, 8 * scale);
  ctx.fillRect(6 * scale, 1 * scale, 2 * scale, 8 * scale);
  if (p.hasBall) {
    ctx.strokeStyle = "#ffd325";
    ctx.lineWidth = 2;
    ctx.strokeRect(-8 * scale, -18 * scale, 16 * scale, 37 * scale);
  }
  if (p.side === "red") {
    ctx.fillStyle = "#ffffff";
    ctx.font = `${6 * scale}px 'Courier New', monospace`;
    ctx.textAlign = "center";
    ctx.fillText(String(p.number), 0, 7 * scale);
  }
  drawEnergy(ctx, p, scale);
  ctx.restore();
}

function drawEnergy(ctx, p, scale) {
  if (p.side !== "red") return;
  ctx.fillStyle = "#101010";
  ctx.fillRect(-8 * scale, 21 * scale, 16 * scale, 2 * scale);
  ctx.fillStyle = p.energy > 0.55 ? "#31e66d" : p.energy > 0.35 ? "#ffd325" : "#ff3b25";
  ctx.fillRect(-8 * scale, 21 * scale, 16 * scale * p.energy, 2 * scale);
}

function drawBall(ctx, f, ball) {
  const px = f.x + (ball.x / FIELD.w) * f.w;
  const py = f.y + (ball.y / FIELD.h) * f.h;
  ctx.fillStyle = "#111";
  ctx.fillRect(px - 7, py - 7, 14, 14);
  ctx.fillStyle = "#f4f4f4";
  ctx.fillRect(px - 5, py - 5, 10, 10);
  ctx.fillStyle = "#111";
  ctx.fillRect(px - 2, py - 2, 4, 4);
}

function drawMini(ctx, width, height) {
  const match = state.match || previewMatch();
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#2f8e21";
  ctx.fillRect(0, 0, width, height);
  ctx.strokeStyle = "#f2fff0";
  ctx.lineWidth = 3;
  ctx.strokeRect(5, 5, width - 10, height - 10);
  line(ctx, width / 2, 5, width / 2, height - 5);
  ctx.beginPath();
  ctx.arc(width / 2, height / 2, 18, 0, Math.PI * 2);
  ctx.stroke();
  for (const p of [...match.red, ...match.white]) {
    ctx.fillStyle = p.side === "red" ? "#e83426" : "#f4f4f4";
    ctx.fillRect((p.x / 100) * (width - 12) + 4, (p.y / 64) * (height - 12) + 4, 5, 5);
  }
  ctx.fillStyle = "#101010";
  ctx.fillRect((match.ball.x / 100) * (width - 12) + 3, (match.ball.y / 64) * (height - 12) + 3, 6, 6);
}

function drawAttractText(ctx, f) {
  ctx.fillStyle = "rgba(0,0,0,.58)";
  ctx.fillRect(f.x + f.w * 0.32, f.y + f.h * 0.38, f.w * 0.36, 116);
  ctx.fillStyle = "#ffd325";
  ctx.font = "42px 'Courier New', monospace";
  ctx.textAlign = "center";
  ctx.fillText("PRESS START", f.x + f.w / 2, f.y + f.h * 0.46);
  ctx.fillStyle = "#f4f4f4";
  ctx.font = "22px 'Courier New', monospace";
  ctx.fillText("选择球星和战术，指挥整支球队", f.x + f.w / 2, f.y + f.h * 0.53);
  ctx.textAlign = "left";
}

let previewCache = null;
function previewMatch() {
  if (previewCache) return previewCache;
  const opponent = levels[save.campaign.stage] || levels[0];
  const redStats = teamStats();
  const whiteStats = { attack: opponent.attack, defense: opponent.defense, speed: opponent.speed, control: opponent.control, stamina: opponent.stamina, star: opponent.star };
  const red = baseFormation.map((slot, index) => makePlayer(slot, "red", redStats, index));
  const white = baseFormation.map((slot, index) => makePlayer({ ...slot, x: 100 - slot.x }, "white", whiteStats, index));
  previewCache = { red, white, elapsed: 0, score: { red: 0, white: 0 }, ball: { x: 42, y: 32, lastTeam: "red" }, highlight: 0 };
  return previewCache;
}

function syncUi() {
  document.querySelectorAll(".tactic-card").forEach(el => el.classList.toggle("active", el.dataset.id === state.selectedTactic));
  document.querySelectorAll(".star-card").forEach(el => el.classList.toggle("active", el.dataset.id === state.selectedStar));
  publishDebugState();
  syncLiveReadouts(state.match);
}

function publishDebugState() {
  app.dataset.screen = state.screen;
  app.dataset.tactic = state.selectedTactic;
  app.dataset.match = state.match && !state.match.finished ? "running" : "idle";
  if (state.match) {
    app.dataset.elapsed = String(Math.round(state.match.elapsed));
    app.dataset.ball = `${state.match.ball.x.toFixed(2)},${state.match.ball.y.toFixed(2)}`;
    app.dataset.score = `${state.match.score.red}-${state.match.score.white}`;
  }
}

function syncLiveReadouts(match) {
  const stats = teamStats();
  const tactic = tactics[state.selectedTactic];
  const statEl = document.querySelector("#statReadout");
  if (statEl) {
    statEl.innerHTML = `
      ${statLine("进攻", stats.attack + tactic.attack)}
      ${statLine("防守", stats.defense + tactic.defense)}
      ${statLine("速度", stats.speed + tactic.speed)}
      ${statLine("控球", stats.control + tactic.control)}
      ${statLine("体力", avgEnergy(match))}
      <div class="readout-note">${match ? `球权 ${possessionText(match)} · 比赛 ${clockText(match)}` : "未开赛，当前展示的是赛前预估。"}</div>
    `;
  }
  const logEl = document.querySelector("#matchLog");
  if (logEl) {
    const log = match?.log || ["等待开赛。"];
    logEl.innerHTML = log.slice(0, 8).map(item => `<p>${item}</p>`).join("");
  }
}

function statLine(label, value) {
  const v = Math.round(value);
  return `<div class="stat-line"><span>${label}</span><i><b style="width:${clamp(v, 5, 100)}%"></b></i><strong>${v}</strong></div>`;
}

function avgEnergy(match) {
  if (!match) return Math.round(teamStats().stamina);
  return Math.round(match.red.reduce((sum, p) => sum + p.energy, 0) / match.red.length * 100);
}

function possessionText(match) {
  const total = match.possession.red + match.possession.white || 1;
  return `${Math.round(match.possession.red / total * 100)}%`;
}

function showBanner(text) {
  const banner = document.querySelector("#banner");
  if (!banner) return;
  banner.textContent = text;
  banner.classList.remove("hidden");
  window.clearTimeout(showBanner.timer);
  showBanner.timer = window.setTimeout(() => banner.classList.add("hidden"), 850);
}

function showModal(title, text) {
  const div = document.createElement("div");
  div.className = "modal-backdrop";
  div.innerHTML = `
    <div class="modal">
      <h2>${title}</h2>
      <p>${text}</p>
      <div class="button-row">
        <button class="pixel-btn primary" data-action="close-modal">继续</button>
        ${state.match?.finished ? `<button class="pixel-btn" data-action="start">下一场</button>` : ""}
      </div>
    </div>
  `;
  document.body.appendChild(div);
  div.addEventListener("click", event => {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    if (button.dataset.action === "close-modal") div.remove();
    if (button.dataset.action === "start") {
      div.remove();
      startMatch();
    }
  });
}

function closeModal() {
  document.querySelector(".modal-backdrop")?.remove();
}

function showCollection() {
  const owned = save.club.unlockedPlayers.map(id => getStar(id));
  showModal(
    "球员图鉴",
    `已拥有 ${owned.length}/${stars.length} 名球员：${owned.map(p => p.name).join("、")}。DIY 形象和动作会挂到 club.skins / club.animations，不影响旧存档。`
  );
}

function dailyShare() {
  const today = todayKey();
  if (save.profile.dailyShareAt === today) {
    showModal("今日已分享", "每日首次分享可以抽球员。");
    return;
  }
  save.profile.dailyShareAt = today;
  const player = drawPlayer(true);
  if (player && !save.club.unlockedPlayers.includes(player.id)) {
    unlock(save.club.unlockedPlayers, player.id);
    unlock(save.gallery.players, player.id);
    showModal("抽到球员", `${player.quality}球员 ${player.name} 加入球队。`);
  } else {
    save.campaign.reputation += 35;
    showModal("转化声望", "抽到已有球员，转化为 35 声望。");
  }
  track("daily_share");
  persist();
  renderApp();
}

function drawPlayer(shared = false) {
  const roll = Math.random();
  const quality = shared
    ? roll < 0.08 ? "传说" : roll < 0.34 ? "史诗" : "普通"
    : roll < 0.05 ? "传说" : roll < 0.28 ? "史诗" : "普通";
  const pool = stars.filter(p => p.quality === quality && p.id !== "tom-cat");
  return pool[Math.floor(Math.random() * pool.length)];
}

function refreshDaily() {
  const today = todayKey();
  if (save.profile.lastEnergyAt !== today) {
    save.profile.lastEnergyAt = today;
    save.profile.energy = 5;
    save.campaign.pointsDate = today;
    save.campaign.pointsToday = 0;
    persist();
  }
}

function getStar(id) {
  return stars.find(p => p.id === id) || stars[0];
}

function opponentTactic(style) {
  return {
    press: "press",
    defense: "hold",
    stamina: "hold",
    possession: "hold",
    counter: "counter",
    star: "joker",
    chaos: "allIn"
  }[style] || "hold";
}

function nearestOpponent(match, player) {
  const opponents = player.side === "red" ? match.white : match.red;
  let best = opponents[0];
  let bestD = Infinity;
  for (const p of opponents) {
    const d = dist(player.x, player.y, p.x, p.y);
    if (d < bestD) {
      best = p;
      bestD = d;
    }
  }
  return { player: best, distance: bestD };
}

function clockText(match) {
  if (!match) return "05:00";
  const left = Math.max(0, MATCH_MS - match.elapsed);
  const m = Math.floor(left / 60000);
  const s = Math.floor((left % 60000) / 1000);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function matchMinute(match) {
  return Math.min(90, Math.floor(match.elapsed / MATCH_MS * 90));
}

function styleText(style) {
  return {
    press: "高压逼抢型，会主动追球",
    defense: "低位铁桶型，禁区防守强",
    stamina: "体能消耗型，后程不容易掉速",
    possession: "控球传导型，会拉开空间",
    counter: "防守反击型，前锋速度快",
    star: "巨星爆发型，关键射门危险",
    chaos: "混沌招式型，风险和上限都高"
  }[style] || "未知球风";
}

function teamName(side) {
  return side === "red" ? "RED" : "WHITE";
}

function otherSide(side) {
  return side === "red" ? "white" : "red";
}

function unlock(list, value) {
  if (!list.includes(value)) list.push(value);
}

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function randomId() {
  return crypto?.randomUUID ? crypto.randomUUID() : `coach-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

function dist(ax, ay, bx, by) {
  return Math.hypot(ax - bx, ay - by);
}

function rand(min, max) {
  return min + Math.random() * (max - min);
}

function line(ctx, x1, y1, x2, y2) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

function seededNoise(i, salt) {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

window.__footballDebug = {
  get state() {
    return state;
  },
  finish(win = true) {
    if (state.match) endMatch(win, "调试结束。");
  },
  tactic: chooseTactic
};
