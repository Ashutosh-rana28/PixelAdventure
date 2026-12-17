import Phaser from 'phaser';
import { sfx } from './audio.js';
import { LEVELS, MAX_LEVEL } from './levels.js';

const SAVE_KEY = 'pixelAdventureSave';

function loadSave() {
  try {
    const parsed = JSON.parse(localStorage.getItem(SAVE_KEY));
    if (!parsed) {
      return { unlockedLevel: 1, coins: 0, bestScore: 0 };
    }
    return {
      unlockedLevel: Math.min(MAX_LEVEL, Math.max(1, parsed.unlockedLevel || 1)),
      coins: parsed.coins || 0,
      bestScore: parsed.bestScore || 0
    };
  } catch {
    return { unlockedLevel: 1, coins: 0, bestScore: 0 };
  }
}

function saveProgress(data) {
  const sanitized = {
    unlockedLevel: Math.min(MAX_LEVEL, Math.max(1, data.unlockedLevel || 1)),
    coins: data.coins || 0,
    bestScore: data.bestScore || 0
  };
  localStorage.setItem(SAVE_KEY, JSON.stringify(sanitized));
}

class MainMenuScene extends Phaser.Scene {
  constructor() {
    super('MainMenu');
  }

  create() {
    this.add.rectangle(400, 300, 800, 600, 0x10182f);

    for (let i = 0; i < 70; i++) {
      const star = this.add.circle(
        Phaser.Math.Between(0, 800),
        Phaser.Math.Between(0, 600),
        Phaser.Math.Between(1, 2),
        0xffffff,
        0.65
      );
      this.tweens.add({
        targets: star,
        alpha: 0.15,
        duration: Phaser.Math.Between(800, 1900),
        yoyo: true,
        repeat: -1
      });
    }

    this.add.text(400, 145, 'PIXEL ADVENTURE', {
      fontSize: '44px',
      fontStyle: 'bold',
      color: '#70e3d0',
      stroke: '#091124',
      strokeThickness: 6
    }).setOrigin(0.5);

    this.add.text(400, 205, 'THE SKYBOUND QUEST', {
      fontSize: '18px',
      color: '#ffdc75'
    }).setOrigin(0.5);

    this.makeButton(400, 325, 'PLAY GAME', () => {
      sfx.ensureContext();
      this.scene.start('LevelSelection');
    });

    this.makeButton(400, 408, 'CONTINUE', () => {
      sfx.ensureContext();
      const data = loadSave();
      this.scene.start('Game', {
        level: Math.min(data.unlockedLevel, MAX_LEVEL)
      });
    });

    this.add.text(400, 540, '20 WORLDS TO CONQUER • A PIXEL WORLD AWAITS', {
      fontSize: '13px',
      color: '#94a3b8'
    }).setOrigin(0.5);
  }

  makeButton(x, y, label, callback) {
    const button = this.add.text(x, y, label, {
      fontSize: '23px',
      fontStyle: 'bold',
      color: '#ffffff',
      backgroundColor: '#17664f',
      padding: { x: 28, y: 15 }
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });

    button.on('pointerover', () => button.setScale(1.08));
    button.on('pointerout', () => button.setScale(1));
    button.on('pointerdown', callback);
  }
}

class LevelSelectionScene extends Phaser.Scene {
  constructor() {
    super('LevelSelection');
  }

  create() {
    const data = loadSave();

    this.add.rectangle(400, 300, 800, 600, 0x10182f);

    for (let i = 0; i < 45; i++) {
      this.add.circle(
        Phaser.Math.Between(0, 800),
        Phaser.Math.Between(0, 600),
        Phaser.Math.Between(1, 2),
        0xffffff,
        0.35
      );
    }

    this.add.text(400, 38, 'SELECT YOUR WORLD', {
      fontSize: '30px',
      color: '#70e3d0',
      fontStyle: 'bold'
    }).setOrigin(0.5);

    this.add.text(400, 72, 'Conquer all 20 stages — boss battles at Levels 10, 15 & 20', {
      fontSize: '13px',
      color: '#94a3b8'
    }).setOrigin(0.5);

    const cols = 5;
    const startX = 112;
    const stepX = 144;
    const startY = 132;
    const stepY = 80;

    for (let i = 1; i <= MAX_LEVEL; i++) {
      const cfg = LEVELS[i];
      const idx = i - 1;
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const x = startX + col * stepX;
      const y = startY + row * stepY;
      const unlocked = data.unlockedLevel >= i;
      this.levelCard(x, y, cfg, unlocked, () => {
        sfx.ensureContext();
        this.scene.start('Game', { level: i });
      });
    }

    this.add.text(
      400, 444,
      `TOTAL COINS: ${data.coins}    •    BEST SCORE: ${data.bestScore}`,
      {
        fontSize: '17px',
        color: '#ffdc75',
        fontStyle: 'bold'
      }
    ).setOrigin(0.5);

    const backBtn = this.add.text(285, 520, 'BACK TO MENU', {
      fontSize: '18px',
      fontStyle: 'bold',
      color: '#ffffff',
      backgroundColor: '#334155',
      padding: { x: 22, y: 12 }
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });

    backBtn.on('pointerover', () => backBtn.setScale(1.06));
    backBtn.on('pointerout', () => backBtn.setScale(1));
    backBtn.on('pointerdown', () => this.scene.start('MainMenu'));

    const resetBtn = this.add.text(515, 520, 'RESET PROGRESS', {
      fontSize: '18px',
      fontStyle: 'bold',
      color: '#ffffff',
      backgroundColor: '#991b1b',
      padding: { x: 20, y: 12 }
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });

    resetBtn.on('pointerover', () => resetBtn.setScale(1.06));
    resetBtn.on('pointerout', () => resetBtn.setScale(1));
    resetBtn.on('pointerdown', () => {
      saveProgress({ unlockedLevel: 1, coins: 0, bestScore: 0 });
      this.scene.restart();
    });
  }

  levelCard(x, y, cfg, enabled, callback) {
    const fill = Phaser.Display.Color.HexStringToColor(
      enabled ? cfg.cardColor : '#1e293b'
    ).color;
    const isBoss = Boolean(cfg.isBossLevel || cfg.boss);
    const stroke = enabled ? (isBoss ? 0xfacc15 : 0xffffff) : 0x475569;

    const container = this.add.container(x, y);
    const bg = this.add.rectangle(0, 0, 130, 68, fill, enabled ? 0.95 : 0.65)
      .setStrokeStyle(2, stroke, enabled ? 0.6 : 0.35);

    const badge = this.add.text(
      0, -20,
      isBoss ? `LVL ${cfg.id} ★` : `LVL ${cfg.id}`,
      {
        fontSize: '11px',
        fontStyle: 'bold',
        color: enabled ? (isBoss ? '#fde047' : '#e2e8f0') : '#64748b'
      }
    ).setOrigin(0.5);

    const title = this.add.text(0, 0, cfg.shortName, {
      fontSize: '13px',
      fontStyle: 'bold',
      color: enabled ? '#ffffff' : '#94a3b8'
    }).setOrigin(0.5);

    const status = this.add.text(0, 20, enabled ? '▶ PLAY' : '🔒 LOCKED', {
      fontSize: '10px',
      color: enabled ? '#a7f3d0' : '#64748b'
    }).setOrigin(0.5);

    container.add([bg, badge, title, status]);
    container.setSize(130, 68);

    if (enabled) {
      container.setInteractive({ useHandCursor: true });
      container.on('pointerover', () => container.setScale(1.07));
      container.on('pointerout', () => container.setScale(1));
      container.on('pointerdown', callback);
    }
  }
}

class GameScene extends Phaser.Scene {
  constructor() {
    super('Game');
    this.resetState(1);
  }

  resetState(level) {
    this.level = level;
    this.levelCfg = LEVELS[level] || LEVELS[1];
    this.score = 0;
    this.levelCoins = 0;
    this.health = 3;
    this.finished = false;
    this.isPaused = false;
    this.pauseGroup = null;
    this.attackReady = true;
    this.isAttacking = false;
    this.wasAirborne = false;
    this.touch = {
      left: false,
      right: false,
      jumpPressed: false,
      dashPressed: false
    };
    this.lastGroundedTime = -1000;
    this.jumpBufferUntil = -1;
    this.lastJumpTime = -1000;
    this.airJumpsLeft = 1;
    this.isWallSliding = false;
    this.wallDir = 0;
    this.wallJumpLockUntil = 0;
    this.isDashing = false;
    this.dashUntil = 0;
    this.dashCooldownUntil = 0;
    this.dashTrailAt = 0;
    this.dashInvulnerable = false;
    this.hitstopTimer = null;
    this.player = null;
    this.playerVisual = null;
    this.goal = null;
    this.ground = null;
    this.lava = null;
    this.platforms = null;
    this.walls = null;
    this.movingPlatforms = [];
    this.disappearingPlatforms = [];
    this.lasers = [];
    this.coins = null;
    this.enemies = null;
    this.icicles = null;
    this.spikes = null;
    this.projectiles = null;
    this.boss = null;
    this.bossBar = null;
    this.bossNameText = null;
    this.bossHealth = 0;
    this.bossMaxHealth = 0;
    this.bossPhase = 1;
    this.lastShotAt = 0;
    this.bossShootTimer = null;
    this.hasCombat = Boolean(
      this.levelCfg.boss ||
      (this.levelCfg.flyingEnemies && this.levelCfg.flyingEnemies.length > 0)
    );
    this.lastSafePos = [...this.levelCfg.spawn];
    this.dustEmitter = null;
    this.sparkleEmitter = null;
    this.hitEmitter = null;
    this.ringEmitter = null;
  }

  init(data) {
    this.resetState(data.level || 1);
  }

  create() {
    const cfg = this.levelCfg;
    this.worldWidth = cfg.worldWidth;

    this.createTextures();
    this.createAnimations();
    this.createBackground();
    this.createParticles();
    this.createPlatforms();
    this.createPlayer();
    this.createCoins();
    this.createHazardsAndEnemies();
    this.createGoal();
    this.createHUD();
    this.createControls();

    this.physics.add.collider(this.player, this.platforms);
    if (this.walls) {
      this.physics.add.collider(this.player, this.walls);
    }
    if (this.movingPlatforms.length > 0) {
      this.movingPlatforms.forEach((plat) => {
        this.physics.add.collider(this.player, plat);
      });
    }
    if (this.disappearingPlatforms.length > 0) {
      this.disappearingPlatforms.forEach((dp) => {
        this.physics.add.collider(this.player, dp.sprite);
      });
    }

    this.physics.add.overlap(
      this.player, this.coins, this.collectCoin, null, this
    );

    if (this.goal) {
      this.physics.add.overlap(
        this.player, this.goal, this.completeLevel, null, this
      );
    }

    this.physics.world.setBounds(0, 0, this.worldWidth, 620);
    if (!cfg.hasGround) {
      this.physics.world.setBoundsCollision(true, true, true, false);
    }

    this.cameras.main.setBounds(0, 0, this.worldWidth, 600);
    this.cameras.main.startFollow(this.player, true, 0.1, 0.1);
    this.cameras.main.setDeadzone(140, 120);
  }

  createTextures() {
    const g = this.make.graphics({ x: 0, y: 0, add: false });

    const hero = (key, legOffset, pose = 'normal') => {
      if (this.textures.exists(key)) return;
      const p = this.make.graphics({ x: 0, y: 0, add: false });

      const bodyY = pose === 'jump' ? -2 : 0;
      p.fillStyle(0x17233f);
      p.fillRect(7, 0 + bodyY, 18, 8);
      p.fillStyle(0xffc58a);
      p.fillRect(8, 7 + bodyY, 16, 13);
      p.fillStyle(0x222b46);
      p.fillRect(19, 11 + bodyY, 3, 3);
      p.fillStyle(0x35c9b5);
      p.fillRect(5, 20 + bodyY, 22, 14);

      p.fillStyle(0xffc58a);
      if (pose === 'jump') {
        p.fillRect(1, 14, 5, 10);
        p.fillRect(26, 14, 5, 10);
      } else if (pose === 'attack') {
        p.fillRect(1, 21, 5, 10);
        p.fillRect(26, 19, 8, 6);
      } else {
        p.fillRect(1, 21, 5, 10);
        p.fillRect(26, 21, 5, 10);
      }

      p.fillStyle(0x303c63);
      p.fillRect(7, 33 + bodyY, 7, 8 + legOffset);
      p.fillRect(19, 33 + bodyY, 7, 8 - legOffset);
      p.fillStyle(0xf5bd54);
      p.fillRect(5, 40 + legOffset + bodyY, 10, 4);
      p.fillRect(19, 40 - legOffset + bodyY, 10, 4);

      p.generateTexture(key, 34, 46);
      p.destroy();
    };

    hero('hero-idle', 0, 'normal');
    hero('hero-run1', 3, 'normal');
    hero('hero-run2', -3, 'normal');
    hero('hero-jump', -2, 'jump');
    hero('hero-attack', 1, 'attack');

    const makePlatform = (key, fill, top, w = 140, h = 20, trim = 4) => {
      if (this.textures.exists(key)) return;
      g.clear();
      g.fillStyle(fill);
      g.fillRoundedRect(0, 0, w, h, 4);
      g.fillStyle(top);
      g.fillRect(0, 0, w, trim);
      g.generateTexture(key, w, h);
    };

    makePlatform('platform-forest', 0x8b5a3c, 0x45c48b);
    makePlatform('platform-lava', 0x3b232e, 0xff6b35);
    makePlatform('platform-ice', 0x4c9ad9, 0xe0f2fe);
    makePlatform('platform-desert', 0xb56d38, 0xf3c27a);
    makePlatform('platform-sky', 0x5d4487, 0x70e3d0, 160, 26, 6);
    makePlatform('platform-cyber', 0x1e1b4b, 0x22d3ee, 145, 22, 5);
    makePlatform('platform-temple', 0x57534e, 0x4ade80, 145, 22, 5);
    makePlatform('platform-volcano', 0x3b1818, 0xf97316, 140, 22, 5);
    makePlatform('platform-peaks', 0x33658a, 0xf0f9ff, 140, 22, 5);
    makePlatform('platform-abyss', 0x3b0764, 0xc084fc, 145, 22, 5);
    makePlatform('platform-void', 0x311042, 0xf472b6, 140, 22, 5);

    makePlatform('wall-forest', 0x5c3d2e, 0x45c48b, 36, 150, 6);
    makePlatform('wall-ice', 0x3b82b8, 0xe0f2fe, 36, 150, 6);
    makePlatform('wall-desert', 0x9c5a2d, 0xf3c27a, 36, 150, 6);
    makePlatform('wall-cyber', 0x1e1b4b, 0x22d3ee, 36, 150, 6);
    makePlatform('wall-temple', 0x44403c, 0x4ade80, 36, 150, 6);
    makePlatform('wall-peaks', 0x2c5282, 0xe0f2fe, 36, 150, 6);

    const makeGround = (key, fill, top) => {
      if (this.textures.exists(key)) return;
      g.clear();
      g.fillStyle(fill);
      g.fillRect(0, 0, 800, 45);
      g.fillStyle(top);
      g.fillRect(0, 0, 800, 6);
      g.generateTexture(key, 800, 45);
    };

    makeGround('ground-forest', 0x1e7659, 0x45c48b);
    makeGround('ground-lava', 0x2c141d, 0x702632);
    makeGround('ground-ice', 0x2e6fa8, 0xdbeafe);
    makeGround('ground-desert', 0xa66332, 0xf0be75);
    makeGround('ground-cyber', 0x131136, 0x22d3ee);
    makeGround('ground-temple', 0x292524, 0x22c55e);
    makeGround('ground-volcano', 0x240b0e, 0x7c2d12);
    makeGround('ground-peaks', 0x1e4e79, 0xe0f2fe);

    if (!this.textures.exists('coin')) {
      g.clear();
      g.fillStyle(0xffb52e);
      g.fillCircle(13, 13, 12);
      g.fillStyle(0xffe68a);
      g.fillCircle(13, 13, 7);
      g.fillStyle(0xffffff);
      g.fillRect(11, 7, 3, 12);
      g.generateTexture('coin', 26, 26);
    }

    if (!this.textures.exists('fire')) {
      g.clear();
      g.fillStyle(0xff5722);
      g.fillCircle(17, 17, 16);
      g.fillStyle(0xffc247);
      g.fillCircle(17, 12, 8);
      g.generateTexture('fire', 34, 34);
    }

    if (!this.textures.exists('icicle')) {
      g.clear();
      g.fillStyle(0x7dd3fc);
      g.fillTriangle(0, 0, 20, 0, 10, 42);
      g.fillStyle(0xe0f2fe);
      g.fillTriangle(4, 0, 12, 0, 10, 32);
      g.generateTexture('icicle', 20, 42);
    }

    if (!this.textures.exists('spikes')) {
      g.clear();
      g.fillStyle(0x64748b);
      for (let i = 0; i < 3; i++) {
        const sx = i * 16;
        g.fillTriangle(sx, 18, sx + 8, 0, sx + 16, 18);
      }
      g.fillStyle(0xe2e8f0);
      for (let i = 0; i < 3; i++) {
        const sx = i * 16;
        g.fillTriangle(sx + 5, 18, sx + 8, 2, sx + 10, 18);
      }
      g.generateTexture('spikes', 48, 18);
    }

    if (!this.textures.exists('sky-enemy')) {
      g.clear();
      g.fillStyle(0x6d28d9);
      g.fillTriangle(0, 12, 12, 4, 14, 18);
      g.fillTriangle(38, 12, 26, 4, 24, 18);
      g.fillStyle(0xa78bfa);
      g.fillCircle(19, 15, 10);
      g.fillStyle(0xfef08a);
      g.fillRect(14, 12, 3, 3);
      g.fillRect(21, 12, 3, 3);
      g.generateTexture('sky-enemy', 38, 28);
    }

    if (!this.textures.exists('boss')) {
      g.clear();
      g.fillStyle(0x842b37);
      g.fillRoundedRect(0, 0, 70, 65, 8);
      g.fillStyle(0xff5c46);
      g.fillRect(10, 10, 12, 10);
      g.fillRect(47, 10, 12, 10);
      g.fillStyle(0xffdc75);
      g.fillRect(12, 12, 5, 5);
      g.fillRect(50, 12, 5, 5);
      g.generateTexture('boss', 70, 65);
    }

    if (!this.textures.exists('dragon-boss')) {
      g.clear();
      // Wings
      g.fillStyle(0x5b21b6);
      g.fillTriangle(0, 26, 22, 12, 24, 42);
      g.fillTriangle(90, 26, 68, 12, 66, 42);
      // Body
      g.fillStyle(0x7c3aed);
      g.fillRoundedRect(18, 14, 54, 58, 10);
      // Crown
      g.fillStyle(0xfacc15);
      g.fillTriangle(28, 14, 34, 2, 40, 14);
      g.fillTriangle(40, 14, 45, 0, 50, 14);
      g.fillTriangle(50, 14, 56, 2, 62, 14);
      // Eyes
      g.fillStyle(0xfef08a);
      g.fillRect(28, 28, 10, 8);
      g.fillRect(52, 28, 10, 8);
      g.fillStyle(0xdc2626);
      g.fillRect(31, 30, 4, 4);
      g.fillRect(55, 30, 4, 4);
      g.generateTexture('dragon-boss', 90, 76);
    }

    if (!this.textures.exists('boss-fireball')) {
      g.clear();
      g.fillStyle(0xf97316);
      g.fillCircle(10, 10, 9);
      g.fillStyle(0xfef08a);
      g.fillCircle(10, 10, 5);
      g.generateTexture('boss-fireball', 20, 20);
    }

    if (!this.textures.exists('portal')) {
      g.clear();
      g.fillStyle(0x35d6bc);
      g.fillCircle(17, 17, 16);
      g.lineStyle(3, 0xffffff, 0.85);
      g.strokeCircle(17, 17, 12);
      g.generateTexture('portal', 34, 34);
    }

    if (!this.textures.exists('cyber-drone')) {
      g.clear();
      g.fillStyle(0x0f172a);
      g.fillRoundedRect(2, 6, 32, 16, 6);
      g.fillStyle(0x22d3ee);
      g.fillRect(0, 10, 6, 8);
      g.fillRect(30, 10, 6, 8);
      g.fillStyle(0xf43f5e);
      g.fillCircle(18, 14, 5);
      g.generateTexture('cyber-drone', 36, 28);
    }

    if (!this.textures.exists('temple-bat')) {
      g.clear();
      g.fillStyle(0x166534);
      g.fillTriangle(0, 10, 12, 3, 14, 18);
      g.fillTriangle(38, 10, 26, 3, 24, 18);
      g.fillStyle(0x4ade80);
      g.fillCircle(19, 14, 9);
      g.fillStyle(0xfacc15);
      g.fillRect(14, 11, 3, 3);
      g.fillRect(21, 11, 3, 3);
      g.generateTexture('temple-bat', 38, 26);
    }

    if (!this.textures.exists('void-drone')) {
      g.clear();
      g.fillStyle(0x4c1d95);
      g.fillTriangle(0, 14, 14, 2, 14, 24);
      g.fillTriangle(38, 14, 24, 2, 24, 24);
      g.fillStyle(0xa855f7);
      g.fillCircle(19, 14, 9);
      g.fillStyle(0xf43f5e);
      g.fillCircle(19, 14, 4);
      g.generateTexture('void-drone', 38, 28);
    }

    if (!this.textures.exists('falling-rock')) {
      g.clear();
      g.fillStyle(0x57534e);
      g.fillCircle(14, 14, 13);
      g.fillStyle(0xf97316);
      g.fillRect(8, 8, 6, 4);
      g.fillRect(16, 15, 5, 4);
      g.generateTexture('falling-rock', 28, 28);
    }

    if (!this.textures.exists('laser-beam')) {
      g.clear();
      g.fillStyle(0xf43f5e, 0.45);
      g.fillRect(0, 0, 14, 140);
      g.fillStyle(0xfda4af, 0.95);
      g.fillRect(4, 0, 6, 140);
      g.generateTexture('laser-beam', 14, 140);
    }

    if (!this.textures.exists('cyber-warden')) {
      g.clear();
      g.fillStyle(0x312e81);
      g.fillRoundedRect(4, 6, 68, 60, 10);
      g.fillStyle(0x22d3ee);
      g.fillRect(0, 20, 8, 24);
      g.fillRect(68, 20, 8, 24);
      g.fillStyle(0xf43f5e);
      g.fillRect(16, 22, 44, 10);
      g.fillStyle(0xffffff);
      g.fillRect(24, 24, 10, 6);
      g.fillRect(42, 24, 10, 6);
      g.generateTexture('cyber-warden', 76, 70);
    }

    if (!this.textures.exists('frost-titan')) {
      g.clear();
      g.fillStyle(0x1e40af);
      g.fillRoundedRect(6, 10, 72, 66, 12);
      g.fillStyle(0x93c5fd);
      g.fillTriangle(16, 12, 24, 0, 32, 12);
      g.fillTriangle(52, 12, 60, 0, 68, 12);
      g.fillStyle(0xe0f2fe);
      g.fillRect(20, 28, 14, 10);
      g.fillRect(50, 28, 14, 10);
      g.fillStyle(0x38bdf8);
      g.fillRect(24, 30, 6, 6);
      g.fillRect(54, 30, 6, 6);
      g.generateTexture('frost-titan', 84, 78);
    }

    if (!this.textures.exists('shadow-emperor')) {
      g.clear();
      g.fillStyle(0x4c0519);
      g.fillTriangle(0, 34, 26, 10, 28, 54);
      g.fillTriangle(96, 34, 70, 10, 68, 54);
      g.fillStyle(0x881337);
      g.fillRoundedRect(20, 16, 56, 66, 12);
      g.fillStyle(0xfacc15);
      g.fillTriangle(28, 16, 36, 0, 44, 16);
      g.fillTriangle(44, 16, 48, 0, 52, 16);
      g.fillTriangle(52, 16, 60, 0, 68, 16);
      g.fillStyle(0xfef08a);
      g.fillRect(30, 32, 12, 9);
      g.fillRect(54, 32, 12, 9);
      g.fillStyle(0xf43f5e);
      g.fillRect(34, 34, 5, 5);
      g.fillRect(58, 34, 5, 5);
      g.generateTexture('shadow-emperor', 96, 86);
    }

    const makeBolt = (key, outer, inner) => {
      if (this.textures.exists(key)) return;
      g.clear();
      g.fillStyle(outer);
      g.fillCircle(10, 10, 9);
      g.fillStyle(inner);
      g.fillCircle(10, 10, 5);
      g.generateTexture(key, 20, 20);
    };

    makeBolt('laser-bolt', 0xf43f5e, 0xffe4e6);
    makeBolt('frost-bolt', 0x38bdf8, 0xf0f9ff);
    makeBolt('shadow-bolt', 0xbe123c, 0xfef08a);

    const makeParticle = (key, color, size) => {
      if (this.textures.exists(key)) return;
      g.clear();
      g.fillStyle(color);
      g.fillCircle(size / 2, size / 2, size / 2);
      g.generateTexture(key, size, size);
    };

    makeParticle('particle-dust', 0xe2e8f0, 6);
    makeParticle('particle-sparkle', 0xffe68a, 8);
    makeParticle('particle-hit', 0xff7849, 8);
    makeParticle('particle-snow', 0xffffff, 6);
    makeParticle('particle-ring', 0x70e3d0, 7);

    g.destroy();
  }

  createAnimations() {
    if (!this.anims.exists('hero-run')) {
      this.anims.create({
        key: 'hero-run',
        frames: [{ key: 'hero-run1' }, { key: 'hero-run2' }],
        frameRate: 9,
        repeat: -1
      });
    }
  }

  createBackground() {
    const cfg = this.levelCfg;
    const bands = 6;
    const bandH = 600 / bands;
    const topC = Phaser.Display.Color.ValueToColor(cfg.skyTop);
    const botC = Phaser.Display.Color.ValueToColor(cfg.skyBottom);

    for (let i = 0; i < bands; i++) {
      const col = Phaser.Display.Color.Interpolate.ColorWithColor(
        topC, botC, bands - 1, i
      );
      const hex = Phaser.Display.Color.GetColor(col.r, col.g, col.b);
      this.add.rectangle(400, i * bandH + bandH / 2, 800, bandH + 2, hex)
        .setScrollFactor(0)
        .setDepth(-30);
    }

    // Celestial body (sun or moon)
    const celestialColor = cfg.theme === 'desert' ? 0xfde047 : 0xfef9c3;
    this.add.circle(640, 110, 34, celestialColor, 0.25)
      .setScrollFactor(0.05)
      .setDepth(-28);
    this.add.circle(640, 110, 22, celestialColor, 0.85)
      .setScrollFactor(0.05)
      .setDepth(-27);

    // Stars (subtle parallax)
    const starCount = cfg.theme === 'desert' ? 25 : 70;
    for (let i = 0; i < starCount; i++) {
      const star = this.add.circle(
        Phaser.Math.Between(5, this.worldWidth),
        Phaser.Math.Between(10, 400),
        Phaser.Math.Between(1, 2),
        cfg.starColor,
        0.6
      ).setScrollFactor(0.12).setDepth(-25);

      this.tweens.add({
        targets: star,
        alpha: 0.15,
        duration: Phaser.Math.Between(800, 1900),
        yoyo: true,
        repeat: -1
      });
    }

    // Far parallax layer (mountains / pyramids / floating spires)
    const farSpan = Math.ceil(this.worldWidth * 0.65) + 400;
    if (cfg.theme === 'desert') {
      for (let x = 80; x < farSpan; x += 260) {
        const size = Phaser.Math.Between(160, 230);
        this.add.triangle(
          x, 555,
          -size / 2, 0,
          0, -size * 0.72,
          size / 2, 0,
          cfg.farColor, 0.85
        ).setScrollFactor(0.22).setDepth(-20);
        this.add.triangle(
          x, 555,
          0, 0,
          0, -size * 0.72,
          size / 2, 0,
          0x78421b, 0.45
        ).setScrollFactor(0.22).setDepth(-19);
      }
    } else if (cfg.theme === 'sky' || cfg.theme === 'abyss' || cfg.theme === 'void') {
      for (let x = 110; x < farSpan; x += 250) {
        const y = Phaser.Math.Between(210, 380);
        this.add.rectangle(x, y, 64, 18, cfg.farColor, 0.7)
          .setScrollFactor(0.22).setDepth(-20);
        this.add.triangle(
          x, y + 9,
          -30, 0,
          30, 0,
          0, 48,
          cfg.farColor, 0.7
        ).setScrollFactor(0.22).setDepth(-20);
        this.add.rectangle(x, y - 22, 26, 26, cfg.nearColor, 0.65)
          .setScrollFactor(0.22).setDepth(-20);
      }
    } else if (cfg.theme === 'cyber') {
      for (let x = 60; x < farSpan; x += 140) {
        const h = Phaser.Math.Between(140, 290);
        this.add.rectangle(x, 560 - h / 2, 74, h, cfg.farColor, 0.85)
          .setScrollFactor(0.2).setDepth(-20);
        this.add.rectangle(x, 560 - h + 16, 46, 4, 0x22d3ee, 0.5)
          .setScrollFactor(0.2).setDepth(-19);
      }
    } else {
      for (let x = 60; x < farSpan; x += 200) {
        const h = Phaser.Math.Between(150, 240);
        this.add.triangle(
          x, 560,
          -140, 0,
          0, -h,
          140, 0,
          cfg.farColor, 0.9
        ).setScrollFactor(0.2).setDepth(-20);
        if (cfg.theme === 'ice' || cfg.theme === 'peaks') {
          this.add.triangle(
            x, 560 - h + 44,
            -35, 0,
            0, -44,
            35, 0,
            0xe0f2fe, 0.75
          ).setScrollFactor(0.2).setDepth(-19);
        }
      }
    }

    // Mid parallax clouds
    const darkCloud = cfg.theme === 'lava' || cfg.theme === 'volcano' || cfg.theme === 'void';
    const cloudColor = darkCloud ? 0x6b2c32 : 0xffffff;
    const cloudAlpha = darkCloud ? 0.32 : 0.45;
    for (let x = 90; x < this.worldWidth; x += 230) {
      const cy = Phaser.Math.Between(70, 210);
      const cloud = this.add.container(x, cy)
        .setScrollFactor(0.35)
        .setDepth(-16)
        .setAlpha(cloudAlpha);
      cloud.add([
        this.add.circle(-18, 0, 16, cloudColor),
        this.add.circle(0, -8, 22, cloudColor),
        this.add.circle(20, 2, 15, cloudColor)
      ]);
      this.tweens.add({
        targets: cloud,
        x: x + 36,
        duration: Phaser.Math.Between(3500, 5500),
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut'
      });
    }

    // Near parallax hills / dunes
    if (cfg.hasGround) {
      for (let x = 70; x < this.worldWidth; x += 240) {
        this.add.ellipse(x, 560, 320, 140, cfg.nearColor, 0.75)
          .setScrollFactor(0.55)
          .setDepth(-12);
      }
    }

    if (cfg.theme === 'ice' || cfg.theme === 'peaks') {
      this.add.particles(0, 0, 'particle-snow', {
        x: { min: 0, max: this.worldWidth },
        y: -10,
        lifespan: 5200,
        speedY: { min: 45, max: 90 },
        speedX: { min: -20, max: 20 },
        scale: { start: 0.9, end: 0.3 },
        alpha: { start: 0.85, end: 0.1 },
        frequency: 65
      }).setDepth(15);
    }

    this.add.text(400, 82, cfg.name, {
      fontSize: '26px',
      color: cfg.theme === 'lava' ? '#ff814b' : '#ffffff',
      fontStyle: 'bold',
      stroke: '#0f172a',
      strokeThickness: 4
    }).setOrigin(0.5).setScrollFactor(0).setDepth(12).setAlpha(0.85);
  }

  createParticles() {
    this.dustEmitter = this.add.particles(0, 0, 'particle-dust', {
      speed: { min: 25, max: 90 },
      angle: { min: 200, max: 340 },
      scale: { start: 1, end: 0 },
      alpha: { start: 0.85, end: 0 },
      lifespan: 320,
      gravityY: 160,
      emitting: false
    }).setDepth(8);

    this.sparkleEmitter = this.add.particles(0, 0, 'particle-sparkle', {
      speed: { min: 45, max: 145 },
      scale: { start: 1.1, end: 0 },
      alpha: { start: 1, end: 0 },
      lifespan: 420,
      gravityY: 120,
      emitting: false
    }).setDepth(12);

    this.hitEmitter = this.add.particles(0, 0, 'particle-hit', {
      speed: { min: 65, max: 210 },
      scale: { start: 1.25, end: 0 },
      alpha: { start: 1, end: 0 },
      lifespan: 360,
      gravityY: 180,
      emitting: false
    }).setDepth(14);

    this.ringEmitter = this.add.particles(0, 0, 'particle-ring', {
      speed: { min: 70, max: 165 },
      angle: { min: 0, max: 360 },
      scale: { start: 1.2, end: 0 },
      alpha: { start: 0.95, end: 0 },
      lifespan: 340,
      emitting: false
    }).setDepth(9);
  }

  createPlatforms() {
    const cfg = this.levelCfg;
    this.platforms = this.physics.add.staticGroup();

    cfg.platforms.forEach(([x, y]) => {
      this.platforms.create(x, y, cfg.platformKey);
    });

    if (cfg.walls) {
      this.walls = this.physics.add.staticGroup();
      cfg.walls.forEach(([x, y]) => {
        this.walls.create(x, y, `wall-${cfg.theme}`);
      });
    }

    if (cfg.movingPlatforms) {
      cfg.movingPlatforms.forEach((mp) => {
        const plat = this.physics.add.image(mp.x, mp.y, cfg.platformKey);
        plat.body.setAllowGravity(false);
        plat.setImmovable(true);
        plat.prevX = mp.x;
        plat.prevY = mp.y;

        this.tweens.add({
          targets: plat,
          x: mp.toX,
          y: mp.toY,
          duration: mp.duration,
          yoyo: true,
          repeat: -1,
          ease: 'Sine.easeInOut'
        });

        this.movingPlatforms.push(plat);
      });
    }

    if (cfg.disappearingPlatforms) {
      cfg.disappearingPlatforms.forEach((dp) => {
        const plat = this.physics.add.staticImage(dp.x, dp.y, cfg.platformKey);
        this.disappearingPlatforms.push({
          sprite: plat,
          solidMs: dp.solidMs || 1600,
          offMs: dp.offMs || 1200,
          phase: dp.phase || 0
        });
      });
    }

    if (cfg.hasGround && cfg.groundKey) {
      this.ground = this.physics.add.staticImage(
        this.worldWidth / 2, 577, cfg.groundKey
      );
      this.ground.setDisplaySize(this.worldWidth, 45);
      this.ground.refreshBody();
    }

    if (cfg.hasLava) {
      this.lava = this.add.rectangle(
        this.worldWidth / 2, 562, this.worldWidth, 26, 0xff4d16
      );
      this.physics.add.existing(this.lava, true);
      this.tweens.add({
        targets: this.lava,
        alpha: 0.45,
        duration: 500,
        yoyo: true,
        repeat: -1
      });
    }
  }

  createPlayer() {
    const [startX, startY] = this.levelCfg.spawn;
    this.player = this.physics.add.sprite(startX, startY, 'hero-idle');
    this.player.setCollideWorldBounds(true);
    this.player.setVisible(false);
    this.player.body.setSize(25, 42);
    this.player.body.setOffset(4, 3);
    this.player.body.setMaxVelocity(280, 720);
    this.player.body.setDragX(1200);

    this.playerVisual = this.add.sprite(startX, startY, 'hero-idle');
    this.playerVisual.setDepth(5);

    if (this.ground) {
      this.physics.add.collider(this.player, this.ground);
    }

    if (this.lava) {
      this.physics.add.overlap(
        this.player, this.lava, this.hitLava, null, this
      );
    }
  }

  createCoins() {
    this.coins = this.physics.add.group({
      allowGravity: false,
      immovable: true
    });

    this.levelCfg.coins.forEach(([x, y]) => {
      const coin = this.coins.create(x, y, 'coin');
      coin.setDepth(4);

      this.tweens.add({
        targets: coin,
        angle: 360,
        duration: 1800,
        repeat: -1
      });

      this.tweens.add({
        targets: coin,
        y: y - 8,
        duration: 700,
        yoyo: true,
        repeat: -1
      });
    });
  }

  createHazardsAndEnemies() {
    const cfg = this.levelCfg;
    this.enemies = this.physics.add.group({
      allowGravity: false,
      immovable: true
    });

    if (cfg.fireEnemies) {
      cfg.fireEnemies.forEach((fe) => {
        const enemy = this.enemies.create(fe.x, fe.y, 'fire');
        enemy.setVelocityX(fe.speed);
        enemy.minX = fe.minX;
        enemy.maxX = fe.maxX;
        enemy.patrolSpeed = Math.abs(fe.speed);
      });
    }

    if (cfg.flyingEnemies) {
      cfg.flyingEnemies.forEach((fe, idx) => {
        const enemy = this.enemies.create(
          fe.x, fe.y, fe.key || 'sky-enemy'
        );
        enemy.setVelocityX(fe.speed);
        enemy.minX = fe.minX;
        enemy.maxX = fe.maxX;
        enemy.patrolSpeed = Math.abs(fe.speed);
        enemy.baseY = fe.y;
        enemy.ampY = fe.ampY;
        enemy.phase = idx * 1.4;
        enemy.destructible = true;
      });
    }

    if (this.enemies.getLength() > 0) {
      this.physics.add.overlap(
        this.player, this.enemies,
        () => this.takeDamage(), null, this
      );
    }

    if (cfg.icicles) {
      this.icicles = this.physics.add.group({
        allowGravity: false,
        immovable: true
      });
      cfg.icicles.forEach((item) => {
        const x = Array.isArray(item) ? item[0] : item.x;
        const y = Array.isArray(item) ? item[1] : item.y;
        const key = Array.isArray(item) ? 'icicle' : (item.key || 'icicle');
        const icicle = this.icicles.create(x, y, key);
        icicle.homeX = x;
        icicle.homeY = y;
        icicle.state = 'hanging';
      });

      this.physics.add.overlap(
        this.player, this.icicles,
        (player, icicle) => {
          this.shatterIcicle(icicle);
          this.takeDamage();
        },
        null, this
      );
    }

    if (cfg.spikes) {
      this.spikes = this.physics.add.staticGroup();
      cfg.spikes.forEach(([x, y]) => {
        const sp = this.spikes.create(x, y, 'spikes');
        sp.body.setSize(40, 12);
        sp.body.setOffset(4, 6);
      });

      this.physics.add.overlap(
        this.player, this.spikes,
        () => this.takeDamage(), null, this
      );
    }

    if (cfg.lasers) {
      cfg.lasers.forEach((ls) => {
        const laser = this.physics.add.staticImage(ls.x, ls.y, 'laser-beam');
        laser.setDepth(4);
        this.lasers.push({ sprite: laser, phase: ls.phase || 0 });
        this.physics.add.overlap(
          this.player, laser,
          () => this.takeDamage(), null, this
        );
      });
    }

    if (cfg.boss) {
      const b = cfg.boss;
      this.boss = this.physics.add.sprite(b.x, b.y, b.key);
      this.boss.body.setAllowGravity(false);
      this.boss.setImmovable(true);
      this.boss.setCollideWorldBounds(true);
      this.boss.setVelocityX(-b.speed);
      this.boss.minX = b.minX;
      this.boss.maxX = b.maxX;
      this.boss.baseSpeed = b.speed;
      this.boss.patrolSpeed = b.speed;
      this.boss.cfg = b;
      this.bossHealth = b.health;
      this.bossMaxHealth = b.health;
      this.bossPhase = 1;
      this.lastShotAt = 0;

      this.physics.add.overlap(
        this.player, this.boss,
        () => this.takeDamage(), null, this
      );

      this.bossBar = this.add.graphics().setScrollFactor(0).setDepth(20);
      this.updateBossBar();

      this.bossNameText = this.add.text(575, 95, b.name, {
        fontSize: '14px',
        fontStyle: 'bold',
        color: '#ff8a65'
      }).setScrollFactor(0).setDepth(20);

      if (b.projectileKey) {
        this.projectiles = this.physics.add.group({ allowGravity: false });
        this.physics.add.overlap(
          this.player, this.projectiles,
          (player, proj) => {
            proj.destroy();
            this.takeDamage();
          },
          null, this
        );
      }
    }
  }

  shatterIcicle(icicle) {
    if (!icicle || icicle.state === 'cooldown') return;
    icicle.state = 'cooldown';
    icicle.body.setAllowGravity(false);
    icicle.setVelocity(0, 0);
    this.hitEmitter.explode(10, icicle.x, icicle.y);
    icicle.setVisible(false);
    icicle.body.enable = false;

    this.time.delayedCall(2400, () => {
      if (!icicle.scene || this.finished) return;
      icicle.body.reset(icicle.homeX, icicle.homeY);
      icicle.setVisible(true);
      icicle.body.enable = true;
      icicle.state = 'hanging';
    });
  }

  createGoal() {
    if (!this.levelCfg.goal) return;
    const [gx, gy] = this.levelCfg.goal;

    this.goal = this.physics.add.staticImage(gx, gy, 'portal');
    this.goal.setScale(1.35);
    this.goal.refreshBody();
    this.goal.setDepth(4);

    this.tweens.add({
      targets: this.goal,
      angle: 360,
      duration: 2800,
      repeat: -1
    });

    this.add.text(gx, gy - 32, 'EXIT', {
      fontSize: '13px',
      fontStyle: 'bold',
      color: '#70e3d0',
      stroke: '#10182f',
      strokeThickness: 3
    }).setOrigin(0.5).setDepth(5);
  }

  createHUD() {
    this.scoreText = this.add.text(20, 20, 'SCORE: 0', {
      fontSize: '19px',
      color: '#ffffff',
      fontStyle: 'bold',
      stroke: '#000000',
      strokeThickness: 3
    }).setScrollFactor(0).setDepth(20);

    this.healthText = this.add.text(20, 48, 'HEALTH: ♥ ♥ ♥', {
      fontSize: '17px',
      color: '#ff7777',
      stroke: '#000000',
      strokeThickness: 2
    }).setScrollFactor(0).setDepth(20);

    this.add.text(610, 20, `WORLD ${String(this.level).padStart(2, '0')}`, {
      fontSize: '17px',
      fontStyle: 'bold',
      color: '#70e3d0',
      stroke: '#000000',
      strokeThickness: 3
    }).setScrollFactor(0).setDepth(20);

    this.add.text(560, 44, 'A/D: MOVE • SPACE: JUMP • SHIFT: DASH', {
      fontSize: '11px',
      color: '#ffffff'
    }).setScrollFactor(0).setDepth(20);

    if (this.hasCombat) {
      this.add.text(560, 62, 'X: ATTACK', {
        fontSize: '11px',
        color: '#ffdc75'
      }).setScrollFactor(0).setDepth(20);
    }

    const muteLabel = () => (sfx.isMuted() ? '🔇 SFX: OFF' : '🔊 SFX: ON');
    const muteColor = () => (sfx.isMuted() ? '#475569' : '#0f766e');
    const muteBtn = this.add.text(355, 22, muteLabel(), {
      fontSize: '13px',
      fontStyle: 'bold',
      color: '#ffffff',
      backgroundColor: muteColor(),
      padding: { x: 10, y: 6 }
    }).setOrigin(0.5, 0).setScrollFactor(0).setDepth(30)
      .setInteractive({ useHandCursor: true });

    muteBtn.on('pointerdown', () => {
      sfx.toggleMute();
      muteBtn.setText(muteLabel());
      muteBtn.setBackgroundColor(muteColor());
      if (!sfx.isMuted()) sfx.coin();
    });

    const pauseBtn = this.add.text(465, 22, '⏸ PAUSE', {
      fontSize: '13px',
      fontStyle: 'bold',
      color: '#ffffff',
      backgroundColor: '#334155',
      padding: { x: 10, y: 6 }
    }).setOrigin(0.5, 0).setScrollFactor(0).setDepth(30)
      .setInteractive({ useHandCursor: true });

    pauseBtn.on('pointerdown', () => {
      if (!this.finished) this.togglePause();
    });
  }

  createControls() {
    this.input.addPointer(2);
    this.keys = this.input.keyboard.createCursorKeys();
    this.wasd = this.input.keyboard.addKeys('W,A,D,X');
    this.pauseKeys = this.input.keyboard.addKeys('ESC,P');
    this.shiftKey = this.input.keyboard.addKey(
      Phaser.Input.Keyboard.KeyCodes.SHIFT
    );

    const hasAttack = this.hasCombat;
    this.addTouchButton(70, 535, '◀', 'left');
    this.addTouchButton(155, 535, '▶', 'right');
    this.addTouchButton(hasAttack ? 525 : 620, 535, 'DASH', 'dash');
    if (hasAttack) {
      this.addTouchButton(625, 535, 'ATK', 'attack');
    }
    this.addTouchButton(725, 535, 'JUMP', 'jump');
  }

  addTouchButton(x, y, label, action) {
    const isTextAction =
      action === 'jump' || action === 'attack' || action === 'dash';
    const bgMap = {
      attack: '#a34222',
      dash: '#0f766e',
      jump: '#1d4ed8'
    };
    const button = this.add.text(x, y, label, {
      fontSize: isTextAction ? '16px' : '27px',
      fontStyle: 'bold',
      color: '#ffffff',
      backgroundColor: bgMap[action] || '#263c55',
      padding: { x: 14, y: 12 }
    }).setOrigin(0.5).setScrollFactor(0).setDepth(30)
      .setInteractive({ useHandCursor: true });

    button.isTouchDown = false;

    button.on('pointerdown', () => {
      sfx.ensureContext();
      if (button.isTouchDown) return;
      button.isTouchDown = true;

      if (action === 'jump') {
        this.touch.jumpPressed = true;
      } else if (action === 'dash') {
        this.touch.dashPressed = true;
      } else if (action === 'attack') {
        if (!this.finished) this.performAttack();
      } else {
        this.touch[action] = true;
      }
    });

    const release = () => {
      button.isTouchDown = false;
      if (action === 'jump') {
        this.touch.jumpPressed = false;
      } else if (action === 'dash') {
        this.touch.dashPressed = false;
      } else if (action === 'left' || action === 'right') {
        this.touch[action] = false;
      }
    };

    button.on('pointerup', release);
    button.on('pointerout', release);
    button.on('pointercancel', release);
  }

  collectCoin(player, coin) {
    if (!coin.active || this.finished) return;

    this.sparkleEmitter.explode(12, coin.x, coin.y);
    coin.destroy();
    sfx.coin();

    this.levelCoins += 1;
    this.score += 10;
    this.scoreText.setText('SCORE: ' + this.score);
  }

  hitLava() {
    if (
      this.finished ||
      this.player.invulnerable ||
      this.dashInvulnerable
    ) return;

    this.takeDamage();
    if (!this.finished && this.player && this.player.active) {
      const [sx, sy] = this.levelCfg.spawn;
      this.player.setPosition(sx, sy);
      this.player.setVelocity(0, 0);
    }
  }

  triggerHitstop(duration = 60) {
    if (this.finished) return;
    if (this.hitstopTimer) {
      this.hitstopTimer.remove(false);
      this.hitstopTimer = null;
    }
    this.physics.world.pause();
    this.tweens.pauseAll();
    this.hitstopTimer = this.time.delayedCall(duration, () => {
      this.hitstopTimer = null;
      if (!this.finished && this.scene.isActive()) {
        this.physics.world.resume();
        this.tweens.resumeAll();
      }
    });
  }

  takeDamage() {
    if (
      this.finished ||
      this.player.invulnerable ||
      this.dashInvulnerable
    ) return;

    sfx.damage();
    this.hitEmitter.explode(14, this.player.x, this.player.y);
    this.cameras.main.shake(160, 0.012);

    this.health -= 1;
    this.healthText.setText(
      'HEALTH: ' + (this.health > 0 ? '♥ '.repeat(this.health).trim() : '')
    );

    this.player.invulnerable = true;
    this.playerVisual.setTint(0xff4444);
    this.player.setVelocityY(-250);

    this.time.delayedCall(1000, () => {
      if (this.player && this.player.active) {
        this.player.invulnerable = false;
        if (this.playerVisual && this.playerVisual.active) {
          this.playerVisual.clearTint();
        }
      }
    });

    if (this.health <= 0) {
      this.showGameOver();
    } else {
      this.triggerHitstop(60);
    }
  }

  updateBossBar() {
    if (!this.bossBar || !this.bossMaxHealth) return;

    this.bossBar.clear();
    this.bossBar.fillStyle(0x431c25);
    this.bossBar.fillRect(575, 115, 180, 13);
    this.bossBar.fillStyle(0xff593f);
    this.bossBar.fillRect(
      575, 115, 180 * Math.max(0, this.bossHealth) / this.bossMaxHealth, 13
    );
  }

  performAttack() {
    if (!this.attackReady || this.finished) return;

    sfx.attack();
    this.isAttacking = true;
    this.attackReady = false;

    const dir = this.player.flipX ? -1 : 1;
    const slash = this.add.arc(
      this.player.x + dir * 24,
      this.player.y,
      26,
      dir === 1 ? -70 : 110,
      dir === 1 ? 70 : 250,
      false,
      0x70e3d0,
      0.8
    ).setDepth(9);

    this.tweens.add({
      targets: slash,
      alpha: 0,
      scale: 1.35,
      duration: 160,
      onComplete: () => slash.destroy()
    });

    this.time.delayedCall(160, () => {
      this.isAttacking = false;
    });
    this.time.delayedCall(420, () => {
      this.attackReady = true;
    });

    // Hit destructible flying enemies / drones in range
    if (this.enemies) {
      this.enemies.getChildren().slice().forEach((enemy) => {
        if (!enemy.active || !enemy.destructible) return;
        const d = Phaser.Math.Distance.Between(
          this.player.x, this.player.y, enemy.x, enemy.y
        );
        if (d < 95) {
          this.hitEmitter.explode(12, enemy.x, enemy.y);
          sfx.bossHit();
          this.score += 25;
          this.scoreText.setText('SCORE: ' + this.score);
          enemy.destroy();
        }
      });
    }

    // Hit boss in range
    if (this.boss && this.boss.active) {
      const distance = Phaser.Math.Distance.Between(
        this.player.x, this.player.y,
        this.boss.x, this.boss.y
      );

      if (distance < 125) {
        this.bossHealth -= 1;
        this.updateBossBar();
        this.boss.setTint(0xffffff);
        this.hitEmitter.explode(18, this.boss.x, this.boss.y);
        sfx.bossHit();
        this.cameras.main.shake(130, 0.01);

        this.time.delayedCall(140, () => {
          if (this.boss && this.boss.active) this.boss.clearTint();
        });

        if (this.bossHealth <= 0) {
          this.hitEmitter.explode(30, this.boss.x, this.boss.y);
          this.boss.destroy();
          this.bossBar.clear();
          this.score += 100;
          this.scoreText.setText('SCORE: ' + this.score);
          this.showLevelComplete();
        } else {
          this.triggerHitstop(60);
        }
      }
    }
  }

  completeLevel() {
    if (this.finished) return;
    if (this.levelCfg.boss) return;

    this.showLevelComplete();
  }

  showLevelComplete() {
    if (this.finished) return;
    this.finished = true;
    if (this.hitstopTimer) {
      this.hitstopTimer.remove(false);
      this.hitstopTimer = null;
    }
    this.tweens.resumeAll();
    this.physics.world.pause();
    if (this.bossShootTimer) this.bossShootTimer.remove();
    sfx.levelComplete();

    const data = loadSave();
    data.coins += this.levelCoins;
    data.bestScore = Math.max(data.bestScore, this.score);
    data.unlockedLevel = Math.min(
      MAX_LEVEL,
      Math.max(data.unlockedLevel, this.level + 1)
    );
    saveProgress(data);

    if (this.level === MAX_LEVEL) {
      this.sparkleEmitter.explode(45, 400, 260);
      this.ringEmitter.explode(35, 400, 260);
      this.showOverlay(
        'LEGENDARY VICTORY!',
        `SHADOW EMPEROR VANQUISHED! ALL 20 WORLDS CLEAR • SCORE: ${this.score}`,
        'MAIN MENU',
        () => {
          this.scene.start('MainMenu');
        }
      );
      return;
    }

    this.showOverlay(
      `${this.levelCfg.name} CLEAR!`,
      `SCORE: ${this.score}  •  COINS: +${this.levelCoins}`,
      'NEXT WORLD',
      () => {
        this.scene.start('Game', { level: this.level + 1 });
      }
    );
  }

  showGameOver() {
    if (this.finished) return;
    this.finished = true;
    if (this.hitstopTimer) {
      this.hitstopTimer.remove(false);
      this.hitstopTimer = null;
    }
    this.tweens.resumeAll();
    this.physics.world.pause();
    if (this.bossShootTimer) this.bossShootTimer.remove();

    this.showOverlay(
      'GAME OVER',
      `YOUR SCORE: ${this.score}`,
      'RESTART',
      () => this.scene.restart({ level: this.level })
    );
  }

  showOverlay(title, subtitle, buttonLabel, callback) {
    this.add.rectangle(
      400, 300, 800, 600, 0x000000, 0.82
    ).setScrollFactor(0).setDepth(100).setInteractive();

    this.add.text(400, 215, title, {
      fontSize: '36px',
      fontStyle: 'bold',
      color: '#70e3d0'
    }).setOrigin(0.5).setScrollFactor(0).setDepth(101);

    this.add.text(400, 278, subtitle, {
      fontSize: '20px',
      color: '#ffffff'
    }).setOrigin(0.5).setScrollFactor(0).setDepth(101);

    const button = this.add.text(400, 368, buttonLabel, {
      fontSize: '22px',
      fontStyle: 'bold',
      color: '#ffffff',
      backgroundColor: '#17664f',
      padding: { x: 25, y: 15 }
    }).setOrigin(0.5).setScrollFactor(0).setDepth(101)
      .setInteractive({ useHandCursor: true });

    button.on('pointerdown', callback);

    const menu = this.add.text(400, 445, 'LEVEL SELECTION', {
      fontSize: '18px',
      color: '#ffdc75'
    }).setOrigin(0.5).setScrollFactor(0).setDepth(101)
      .setInteractive({ useHandCursor: true });

    menu.on('pointerdown', () => {
      this.scene.start('LevelSelection');
    });
  }

  togglePause() {
    if (this.finished) return;

    if (!this.isPaused) {
      this.isPaused = true;
      if (this.hitstopTimer) {
        this.hitstopTimer.remove(false);
        this.hitstopTimer = null;
      }
      this.physics.world.pause();
      this.tweens.pauseAll();

      this.pauseGroup = this.add.group();

      const backdrop = this.add.rectangle(
        400, 300, 800, 600, 0x000000, 0.78
      ).setScrollFactor(0).setDepth(120).setInteractive();

      const title = this.add.text(400, 175, 'PAUSED', {
        fontSize: '40px',
        fontStyle: 'bold',
        color: '#70e3d0'
      }).setOrigin(0.5).setScrollFactor(0).setDepth(121);

      const makePauseBtn = (y, label, bgColor, onClick) => {
        const btn = this.add.text(400, y, label, {
          fontSize: '20px',
          fontStyle: 'bold',
          color: '#ffffff',
          backgroundColor: bgColor,
          padding: { x: 24, y: 12 }
        }).setOrigin(0.5).setScrollFactor(0).setDepth(121)
          .setInteractive({ useHandCursor: true });

        btn.on('pointerover', () => btn.setScale(1.05));
        btn.on('pointerout', () => btn.setScale(1));
        btn.on('pointerdown', onClick);
        return btn;
      };

      const resumeBtn = makePauseBtn(275, 'RESUME', '#17664f', () => {
        this.togglePause();
      });

      const restartBtn = makePauseBtn(348, 'RESTART LEVEL', '#1d4ed8', () => {
        this.isPaused = false;
        this.tweens.resumeAll();
        this.scene.restart({ level: this.level });
      });

      const menuBtn = makePauseBtn(421, 'MAIN MENU', '#334155', () => {
        this.isPaused = false;
        this.tweens.resumeAll();
        this.scene.start('MainMenu');
      });

      const hint = this.add.text(400, 490, 'Press ESC or P to resume', {
        fontSize: '13px',
        color: '#94a3b8'
      }).setOrigin(0.5).setScrollFactor(0).setDepth(121);

      this.pauseGroup.addMultiple([
        backdrop, title, resumeBtn, restartBtn, menuBtn, hint
      ]);
    } else {
      this.isPaused = false;
      if (this.pauseGroup) {
        this.pauseGroup.destroy(true);
        this.pauseGroup = null;
      }
      this.physics.world.resume();
      this.tweens.resumeAll();
    }
  }

  triggerSquash(sx, sy, duration = 90) {
    this.tweens.killTweensOf(this.playerVisual);
    this.playerVisual.setScale(1);
    this.playerVisual.setAngle(0);
    this.tweens.add({
      targets: this.playerVisual,
      scaleX: sx,
      scaleY: sy,
      duration,
      yoyo: true
    });
  }

  triggerAirFlip() {
    this.tweens.killTweensOf(this.playerVisual);
    this.playerVisual.setScale(0.9, 1.12);
    this.playerVisual.setAngle(0);
    this.tweens.add({
      targets: this.playerVisual,
      angle: this.player.flipX ? -360 : 360,
      scaleX: 1,
      scaleY: 1,
      duration: 300,
      ease: 'Cubic.easeOut',
      onComplete: () => {
        if (this.playerVisual && this.playerVisual.active) {
          this.playerVisual.setAngle(0);
          this.playerVisual.setScale(1);
        }
      }
    });

    const ring = this.add.circle(
      this.player.x, this.player.y + 14, 10
    ).setStrokeStyle(3, 0x70e3d0, 0.95).setDepth(9);
    this.tweens.add({
      targets: ring,
      scale: 3.2,
      alpha: 0,
      duration: 240,
      onComplete: () => ring.destroy()
    });
    this.ringEmitter.explode(14, this.player.x, this.player.y + 14);
  }

  spawnDashGhost() {
    const ghost = this.add.sprite(
      this.player.x, this.player.y, this.playerVisual.texture.key
    )
      .setFlipX(this.player.flipX)
      .setTint(0x38bdf8)
      .setAlpha(0.55)
      .setDepth(4);
    this.tweens.add({
      targets: ghost,
      alpha: 0,
      scale: 0.85,
      duration: 180,
      onComplete: () => ghost.destroy()
    });
  }

  update(time) {
    if (!this.player || !this.player.body || this.finished) return;

    if (this.pauseKeys) {
      const escPressed = Phaser.Input.Keyboard.JustDown(this.pauseKeys.ESC);
      const pPressed = Phaser.Input.Keyboard.JustDown(this.pauseKeys.P);
      if (escPressed || pPressed) {
        this.togglePause();
        return;
      }
    }

    if (this.isPaused || this.physics.world.isPaused) return;

    const body = this.player.body;
    const onGround = body.blocked.down || body.touching.down;

    // Update moving platforms & carry player cleanly
    if (this.movingPlatforms.length > 0) {
      this.movingPlatforms.forEach((plat) => {
        const dx = plat.x - plat.prevX;
        const dy = plat.y - plat.prevY;
        const standingOnPlat =
          onGround &&
          body.velocity.y >= -10 &&
          Math.abs(body.bottom - plat.body.top) <= 10 &&
          this.player.x >= plat.x - plat.width / 2 - 10 &&
          this.player.x <= plat.x + plat.width / 2 + 10;

        if (standingOnPlat) {
          this.player.x += dx;
          this.player.y += dy;
        }
        plat.prevX = plat.x;
        plat.prevY = plat.y;
      });
    }

    // Save safe recovery spot on static islands in Level 5
    if (onGround && !this.levelCfg.hasGround) {
      this.lastSafePos = [this.player.x, this.player.y - 10];
    }

    // Landing dust & squash animation
    if (this.wasAirborne && onGround) {
      this.dustEmitter.explode(9, this.player.x, body.bottom);
      this.triggerSquash(1.22, 0.8, 90);
    }
    this.wasAirborne = !onGround;

    if (onGround) {
      this.lastGroundedTime = time;
      this.airJumpsLeft = 1;
    }

    // Eagerly evaluate all JustDown checks (no short-circuiting)
    const kSpace = Phaser.Input.Keyboard.JustDown(this.keys.space);
    const kUp = Phaser.Input.Keyboard.JustDown(this.keys.up);
    const kW = Phaser.Input.Keyboard.JustDown(this.wasd.W);
    const kShift = Phaser.Input.Keyboard.JustDown(this.shiftKey);

    const rawJumpPressed = kSpace || kUp || kW || this.touch.jumpPressed;
    this.touch.jumpPressed = false;

    const rawDashPressed = kShift || this.touch.dashPressed;
    this.touch.dashPressed = false;

    const left = this.keys.left.isDown ||
      this.wasd.A.isDown || this.touch.left;
    const right = this.keys.right.isDown ||
      this.wasd.D.isDown || this.touch.right;

    // Dash trigger & active dash update
    if (rawDashPressed && !this.isDashing && time >= this.dashCooldownUntil) {
      const dashDir = left ? -1 : right ? 1 : (this.player.flipX ? -1 : 1);
      this.isDashing = true;
      this.dashInvulnerable = true;
      this.dashUntil = time + 165;
      this.dashCooldownUntil = time + 650;
      this.dashTrailAt = 0;
      body.setAllowGravity(false);
      body.setAccelerationX(0);
      body.setMaxVelocity(580, 720);
      body.setVelocity(dashDir * 560, 0);
      this.player.setFlipX(dashDir < 0);
      this.playerVisual.setTint(0x70e3d0);
      this.triggerSquash(1.2, 0.85, 80);
      sfx.dash();
      this.dustEmitter.explode(8, this.player.x, this.player.y + 10);
    }

    if (this.isDashing) {
      if (time >= this.dashTrailAt) {
        this.spawnDashGhost();
        this.dashTrailAt = time + 26;
      }
      if (time >= this.dashUntil) {
        this.isDashing = false;
        this.dashInvulnerable = false;
        body.setAllowGravity(true);
        body.setMaxVelocity(280, 720);
        body.setVelocityX(body.velocity.x * 0.35);
        if (!this.player.invulnerable) {
          this.playerVisual.clearTint();
        }
      }
    } else {
      // Wall slide check (only against platforms/walls, not world boundaries)
      const touchingLeft = body.blocked.left || body.touching.left;
      const touchingRight = body.blocked.right || body.touching.right;
      const awayFromBounds =
        this.player.x > 22 && this.player.x < this.worldWidth - 22;

      if (
        !onGround &&
        awayFromBounds &&
        body.velocity.y > 0 &&
        ((touchingLeft && left) || (touchingRight && right))
      ) {
        this.isWallSliding = true;
        this.wallDir = touchingLeft ? -1 : 1;
        body.setVelocityY(Math.min(body.velocity.y, 115));
        if (Math.random() < 0.25) {
          this.dustEmitter.explode(
            1, this.player.x + this.wallDir * 12, this.player.y
          );
        }
      } else {
        this.isWallSliding = false;
        this.wallDir = 0;
      }

      // Horizontal movement (snappy ground control, paused briefly after wall jump)
      if (time >= this.wallJumpLockUntil) {
        body.setAccelerationX(0);
        if (left) {
          body.setVelocityX(-235);
          this.player.setFlipX(true);
        } else if (right) {
          body.setVelocityX(235);
          this.player.setFlipX(false);
        } else {
          body.setVelocityX(0);
        }
      }

      // Strictly edge-triggered Jump: Coyote (100ms), Landing Buffer (100ms), Cooldown (150ms)
      const canCoyote = (time - this.lastGroundedTime) <= 100;
      const jumpCooldownOk = (time - this.lastJumpTime) >= 150;

      if (this.jumpBufferUntil > 0 && time > this.jumpBufferUntil) {
        this.jumpBufferUntil = -1;
      }

      if (rawJumpPressed) {
        if (jumpCooldownOk) {
          if (onGround || canCoyote) {
            this.jumpBufferUntil = -1;
            this.lastGroundedTime = -1000;
            this.lastJumpTime = time;
            sfx.jump();
            body.setVelocityY(-490);
            this.dustEmitter.explode(7, this.player.x, body.bottom);
            this.triggerSquash(0.84, 1.18, 95);
          } else if (this.isWallSliding) {
            this.jumpBufferUntil = -1;
            this.lastJumpTime = time;
            this.wallJumpLockUntil = time + 140;
            this.airJumpsLeft = 1;
            sfx.jump();
            body.setVelocityX(-this.wallDir * 270);
            body.setVelocityY(-470);
            this.player.setFlipX(this.wallDir > 0);
            this.dustEmitter.explode(
              7, this.player.x + this.wallDir * 12, this.player.y
            );
            this.triggerSquash(0.84, 1.18, 95);
            this.isWallSliding = false;
          } else if (this.airJumpsLeft > 0) {
            this.jumpBufferUntil = -1;
            this.airJumpsLeft -= 1;
            this.lastJumpTime = time;
            sfx.jump();
            body.setVelocityY(-455);
            this.triggerAirFlip();
          } else {
            this.jumpBufferUntil = time + 100;
          }
        } else if (!onGround) {
          this.jumpBufferUntil = time + 100;
        }
      } else if (
        onGround &&
        jumpCooldownOk &&
        this.jumpBufferUntil > 0 &&
        time <= this.jumpBufferUntil
      ) {
        this.jumpBufferUntil = -1;
        this.lastGroundedTime = -1000;
        this.lastJumpTime = time;
        sfx.jump();
        body.setVelocityY(-490);
        this.dustEmitter.explode(7, this.player.x, body.bottom);
        this.triggerSquash(0.84, 1.18, 95);
      }
    }

    const kAttack = Phaser.Input.Keyboard.JustDown(this.wasd.X);
    if (this.hasCombat && kAttack) {
      this.performAttack();
    }

    // Update disappearing / blinking platforms
    if (this.disappearingPlatforms.length > 0) {
      this.disappearingPlatforms.forEach((dp) => {
        const cycle = dp.solidMs + dp.offMs;
        const t = (time + dp.phase) % cycle;
        const warnWindow = 550;
        if (t < dp.solidMs - warnWindow) {
          dp.sprite.setAlpha(1);
          dp.sprite.body.enable = true;
        } else if (t < dp.solidMs) {
          dp.sprite.setAlpha(Math.floor(time / 90) % 2 === 0 ? 0.95 : 0.35);
          dp.sprite.body.enable = true;
        } else {
          dp.sprite.setAlpha(0.14);
          dp.sprite.body.enable = false;
        }
      });
    }

    // Update laser traps (ON -> WARNING -> OFF)
    if (this.lasers.length > 0) {
      this.lasers.forEach((ls) => {
        const cycle = 2850;
        const t = (time + ls.phase) % cycle;
        if (t < 1400) {
          ls.sprite.setAlpha(0.95);
          ls.sprite.body.enable = true;
        } else if (t < 1750) {
          ls.sprite.setAlpha(Math.floor(time / 70) % 2 === 0 ? 0.45 : 0.15);
          ls.sprite.body.enable = false;
        } else {
          ls.sprite.setAlpha(0.1);
          ls.sprite.body.enable = false;
        }
      });
    }

    // Update patrolling enemies
    if (this.enemies) {
      this.enemies.getChildren().forEach((enemy) => {
        if (!enemy.active) return;
        if (enemy.x <= enemy.minX) {
          enemy.setVelocityX(enemy.patrolSpeed);
          enemy.setFlipX(false);
        } else if (enemy.x >= enemy.maxX) {
          enemy.setVelocityX(-enemy.patrolSpeed);
          enemy.setFlipX(true);
        }
        if (enemy.baseY !== undefined) {
          enemy.y = enemy.baseY + Math.sin(time * 0.004 + enemy.phase) * enemy.ampY;
        }
      });
    }

    // Update falling icicles / rocks
    if (this.icicles) {
      this.icicles.getChildren().forEach((icicle) => {
        if (!icicle.active) return;
        if (
          icicle.state === 'hanging' &&
          Math.abs(this.player.x - icicle.x) < 110 &&
          this.player.y > icicle.y
        ) {
          icicle.state = 'shaking';
          this.tweens.add({
            targets: icicle,
            x: icicle.homeX + 3,
            duration: 50,
            yoyo: true,
            repeat: 4,
            onComplete: () => {
              if (!icicle.scene || this.finished) return;
              icicle.state = 'falling';
              icicle.body.setAllowGravity(true);
            }
          });
        } else if (icicle.state === 'falling' && icicle.y >= 535) {
          this.shatterIcicle(icicle);
        }
      });
    }

    // Update multi-phase boss patrol & attacks
    if (this.boss && this.boss.active) {
      const bCfg = this.boss.cfg;
      const ratio = this.bossHealth / this.bossMaxHealth;
      let nextPhase = 1;
      if (bCfg.phases === 2 && ratio <= 0.5) {
        nextPhase = 2;
      } else if (bCfg.phases === 3) {
        if (ratio <= 0.34) nextPhase = 3;
        else if (ratio <= 0.67) nextPhase = 2;
      }

      if (nextPhase !== this.bossPhase) {
        this.bossPhase = nextPhase;
        this.boss.patrolSpeed = bCfg.speed * (1 + (nextPhase - 1) * 0.38);
        const dir = this.boss.body.velocity.x >= 0 ? 1 : -1;
        this.boss.setVelocityX(dir * this.boss.patrolSpeed);
        if (this.bossNameText) {
          this.bossNameText.setText(`${bCfg.name} (PHASE ${nextPhase})`);
        }
        this.cameras.main.shake(180, 0.012);
        this.hitEmitter.explode(20, this.boss.x, this.boss.y);
      }

      if (this.boss.x <= this.boss.minX) {
        this.boss.setVelocityX(this.boss.patrolSpeed);
        this.boss.setFlipX(false);
      } else if (this.boss.x >= this.boss.maxX) {
        this.boss.setVelocityX(-this.boss.patrolSpeed);
        this.boss.setFlipX(true);
      }

      if (bCfg.projectileKey && this.projectiles) {
        const delay = (bCfg.shootDelay || 1600) / (1 + (this.bossPhase - 1) * 0.25);
        if (time - this.lastShotAt >= delay) {
          const dist = Phaser.Math.Distance.Between(
            this.player.x, this.player.y, this.boss.x, this.boss.y
          );
          if (dist < 680) {
            this.lastShotAt = time;
            const baseAngle = Phaser.Math.Angle.Between(
              this.boss.x, this.boss.y, this.player.x, this.player.y
            );
            const angles =
              this.bossPhase === 3
                ? [-0.45, -0.22, 0, 0.22, 0.45]
                : this.bossPhase === 2
                  ? [-0.22, 0, 0.22]
                  : [0];
            const boltSpeed = 235 + (this.bossPhase - 1) * 35;

            angles.forEach((offset) => {
              const proj = this.projectiles.create(
                this.boss.x, this.boss.y, bCfg.projectileKey
              );
              const ang = baseAngle + offset;
              proj.setVelocity(
                Math.cos(ang) * boltSpeed,
                Math.sin(ang) * boltSpeed
              );
              this.time.delayedCall(3200, () => {
                if (proj && proj.active) proj.destroy();
              });
            });
          }
        }
      }
    }

    // Smooth player animation selection
    if (this.isAttacking) {
      this.playerVisual.stop();
      this.playerVisual.setTexture('hero-attack');
    } else if (!onGround) {
      this.playerVisual.stop();
      this.playerVisual.setTexture('hero-jump');
    } else if (Math.abs(body.velocity.x) > 15) {
      this.playerVisual.play('hero-run', true);
    } else {
      this.playerVisual.stop();
      this.playerVisual.setTexture('hero-idle');
    }

    // Lava fallback & Sky Castle pit recovery
    if (this.levelCfg.hasLava && body.bottom >= 550) {
      this.hitLava();
    } else if (!this.levelCfg.hasGround && this.player.y > 610) {
      this.takeDamage();
      if (!this.finished && this.player && this.player.active) {
        this.player.setPosition(this.lastSafePos[0], this.lastSafePos[1]);
        this.player.setVelocity(0, 0);
      }
    }

    // Sync visual sprite to physics hitbox without mutating physics bounds
    if (this.playerVisual && this.playerVisual.active) {
      this.playerVisual.setPosition(
        this.player.x,
        this.player.y + 23 * (1 - this.playerVisual.scaleY)
      );
      this.playerVisual.setFlipX(this.player.flipX);
    }
  }
}

new Phaser.Game({
  type: Phaser.AUTO,
  width: 800,
  height: 600,
  parent: 'game',
  pixelArt: true,
  roundPixels: true,
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { y: 1000 },
      debug: false
    }
  },
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
  },
  scene: [
    MainMenuScene,
    LevelSelectionScene,
    GameScene
  ]
});
