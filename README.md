# Retro Pixel Snake
> 🐍 A modern, standalone desktop revival of the classic Snake arcade game featuring dynamic difficulty, WebAudio synthesis, and neon pixel aesthetics.

---

## 1. 产品概述 (Product Overview)
**Retro Pixel Snake** 是一款跨平台的复古像素风贪吃蛇单机游戏，使用 JavaScript 与 HTML5 Canvas 原生开发，并通过 Electron 框架打包为独立桌面应用。产品去除了所有无用的窗口框体，采用完全沉浸式的 `Frameless Window` 体系设计原生 UI，内置完善的难度等级与结算系统。

**主要特性：**
*   🎮 **街机像素级渲染**：强制去除所有抗锯齿模糊，原汁原味还原 CRT 显示器上的点阵像素美学。
*   ⚙️ **纯享桌面端体验**：采用无边框自定义标题栏设计，通过 IPC (进程间通信) 实现优雅的最小化与关闭操作。
*   🚀 **无感自动加载**：利用 Electron 底层的 `autoplayPolicy` 配置，游戏启动便可脱离鼠标点击束缚，自加载环境底噪与游戏 BGM。
*   🎶 **双轴音频系统**：底层基于 Web Audio API 动态生成经典的“正弦/方波”吃分及坠毁 8-bit 音效，并外层辅以无缝的 BGM 交叉混音器。

---

## 2. 功能使用指南 (Usage Guide)

### 第一步：启动游戏大厅 (Main Menu)
- 双击桌面主程序（或直接在免装目录运行）。
- 初始化完毕后背景会自动播放舒缓的 `bgm_menu.mp3`。
- **菜单按钮**：
  - **[START GAME]**: 立即以选定的模式进入战斗。
  - **[OPTIONS]**: 展开设置面板，在此处可以用滑动条精准配置主背景音乐 (Music) 及 局内打击音效 (SFX) 的音量 (0~10 档位实时预览)。
  - **[EXIT]**: 瞬间关闭游戏释放内存。

### 第二步：核心战局 (Gameplay)
您需要在 **40x40** 的巨型网格中游走，并尽可能多地吃掉随机点亮的红色果实。屏幕内将持续维持 5 颗红果实等待采摘，以确保高烈度的心流体验。
*   **操作方式**：支持标准的 `W / A / S / D` 或是游戏手柄常用的 `↑ / ↓ / ← / →` 方向键。
*   **暂停游戏**：按下键盘【空格（Space）】 或者点击画面下方的 `PAUSE` 按钮。暂停时 BGM 亦会自动挂起。

### 第三步：进阶游戏机制 (Advanced Mechanics)
本产品不仅是简单的积分器，而是设计了一套正反馈与危机管控相互交织的深度系统：
*   **阶梯难度选单 (Difficulty)**：
    *   **CASUAL (休闲)**：蛇的移动速度永久恒定（120ms/格），适合放松禅意流。
    *   **NORMAL (普通) & HARD (困难)**：每累积涨幅一定分数提升一次 Level 等级，蛇的移动速度随着 Level 无衰减几何级增加，考验动态视力和肌肉反应。
*   **救命的 "紫晶果肉" (Special Slow-down)**：
    - 此道具仅在 Normal 与 Hard 模式的 10 Level 以后才会随机出现！
    - 拥有 **10秒生命倒计时**（最后 3 秒呈爆闪状态）。
    - 吞下紫果能立即获取 **50** 巨额加分，并且最为关键的是——**永久将失控的速度曲线下放到原有的底层基准慢速**，为你争取苟延残喘的时间。
*   **"十全十美" 里程碑 (Milestone Rush)**：
    - 当你在逆境中成功闯入第 `10`、`20`、`30` 等整数关卡大关时，全场会在瞬间额外爆发 **20 颗红果**作为奖赏。

### 第四步：死亡重开与评价 (Ranking)
一旦蛇头触及场地电网边缘或者撞击自身，游戏结束并播放专属绝望散弦特效音。
系统会根据你的分数，在大屏幕盖章你的荣耀等级（`C`、`B`、`A`、`S` 乃至超越极限的 `S+`）。你可以通过快捷回车或点击 `CONTINUE` 瞬时再战。

---

## 3. 技术规约与架构设计 (Technical Architecture)

### 3.1 目录结构与规范 (Directory Structure)
当前项目遵循标准的业内的最佳实践搭建体系：
```text
.
├── src/                    # 存储真正的核心业务逻辑源码
│   ├── index.html          # Web UI 启动页面包含 DOM、CSS 及 GameLoop JS 控制流
│   └── main.js             # Electron 主进程通信中枢及窗口底层权限控制
├── assets/                 # 持久化的媒体、图像源文件
│   ├── audio/              # OGG/MP3 等多媒体波形文件归档
│   │   ├── bgm_game.mp3
│   │   └── bgm_menu.mp3
│   └── images/
│       └── icon.png        # 高清应用主源头矢量或像素图标
├── build/                  # Electron-builder 打包期间检索的工具材料源
│   └── icon.png            # 必须放置供 NSIS 安装器生成系统级 .ico 缩略图
├── dist/                   # 经过 webpack 或 electron-builder 吐出的产物编译目录
├── package.json            # 依赖包及指令的 Meta 文件
└── README.md               # 游戏产品使用及技术接入文档（该文档）
```

### 3.2 运行环境与二次开发配置
需要装载任意大于 16.x 版的 **Node.js**:
1. 检出代码并进入 `Retro Pixel Snake` 根目录。
2. 拉取本地 Node Modules 环境模块:
   ```bash
   npm install
   ```
3. 本地编译预览热执行:
   ```bash
   npm start
   ```
4. 执行 CI/CD 打包流水出包（自动封装基于 `NSIS` 的 Windows .exe 部署向导）:
   ```bash
   npm run build
   ```

*(End of Document)*
