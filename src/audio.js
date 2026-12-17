class SoundFX {
  constructor() {
    this.ctx = null;
    try {
      this.muted =
        typeof localStorage !== 'undefined' &&
        localStorage.getItem('pixelAdventureMuted') === 'true';
    } catch {
      this.muted = false;
    }
  }

  isMuted() {
    return this.muted;
  }

  toggleMute() {
    this.muted = !this.muted;
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem('pixelAdventureMuted', String(this.muted));
      }
    } catch {
      // Ignore storage errors
    }
    return this.muted;
  }

  ensureContext() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  tone({
    freq = 440,
    endFreq = freq,
    duration = 0.12,
    type = 'square',
    volume = 0.12,
    delay = 0
  }) {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== freq) {
      osc.frequency.exponentialRampToValueAtTime(
        Math.max(20, endFreq),
        now + duration
      );
    }

    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.01);
  }

  jump() {
    this.tone({
      freq: 240,
      endFreq: 540,
      duration: 0.13,
      type: 'triangle',
      volume: 0.15
    });
  }

  coin() {
    this.tone({
      freq: 987.77,
      duration: 0.07,
      type: 'sine',
      volume: 0.14
    });
    this.tone({
      freq: 1318.51,
      duration: 0.16,
      type: 'sine',
      volume: 0.14,
      delay: 0.065
    });
  }

  attack() {
    this.tone({
      freq: 420,
      endFreq: 110,
      duration: 0.11,
      type: 'sawtooth',
      volume: 0.11
    });
  }

  dash() {
    this.tone({
      freq: 560,
      endFreq: 190,
      duration: 0.1,
      type: 'triangle',
      volume: 0.13
    });
  }

  damage() {
    this.tone({
      freq: 200,
      endFreq: 65,
      duration: 0.22,
      type: 'sawtooth',
      volume: 0.16
    });
  }

  bossHit() {
    this.tone({
      freq: 150,
      endFreq: 55,
      duration: 0.15,
      type: 'square',
      volume: 0.15
    });
    this.tone({
      freq: 620,
      endFreq: 310,
      duration: 0.09,
      type: 'triangle',
      volume: 0.1,
      delay: 0.02
    });
  }

  levelComplete() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      this.tone({
        freq,
        duration: idx === notes.length - 1 ? 0.32 : 0.12,
        type: 'triangle',
        volume: 0.15,
        delay: idx * 0.09
      });
    });
  }
}

export const sfx = new SoundFX();
