# 游戏架构方向

## 目标

这是一个长期项目，不应该停留在 HTML 原型。核心方向是做一个轻量 2D 足球指挥游戏：

- 玩家操控整支球队。
- 比赛是实时模拟，小人必须根据指令跑位和行动。
- 数值必须反馈到比赛结果里。
- 存档必须能跨版本迁移。
- 后续能加入明星球员 DIY、特殊机制、活动、埋点和商业化。

## 当前分层

第一版为了快速可玩，仍在 `src/game.js` 内集中实现：

- data：球星、关卡、战术、阵型配置。
- save：创建存档、迁移、持久化。
- sim：球员、足球、跑位、抢断、传球、射门。
- render：canvas 球场、像素小人、小地图。
- ui：右侧教练面板、指令按钮、日志、弹窗。

下一阶段应拆成模块，避免继续堆大文件。

## 核心模拟

每个球员是一个实体：

- 位置：`x/y`
- 目标：`targetX/targetY`
- 速度：由 `speed` 和体力决定
- 状态：是否持球、冷却、朝向、体力
- 属性：进攻、防守、速度、控球、体力、球星

每个战术指令改变：

- 球员目标点
- 压迫半径
- 传球节奏
- 射门倾向
- 失误/被反击风险
- 体力消耗

## 后续模块建议

```text
src/
  data/
    players.js
    tactics.js
    levels.js
    formations.js
  engine/
    match.js
    player-ai.js
    ball.js
    rules.js
    rng.js
  render/
    canvas-renderer.js
    sprites.js
    effects.js
  save/
    schema.js
    migrate.js
    storage.js
  ui/
    app.js
    coach-panel.js
    modal.js
```

## 存档原则

存档保存稳定 ID，不保存配置副本：

- `unlockedPlayers: ["messi", "saka"]`
- `skins: { "messi": "skin-id" }`
- `animations: { "ronaldo": "bicycle-kick-v1" }`
- `campaign.stage`
- `training`
- `gallery`

配置表可以更新。迁移函数只负责补字段、修 ID、处理废弃内容。
