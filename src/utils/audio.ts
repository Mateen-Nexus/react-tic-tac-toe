// Low-latency procedural synth sound effect engine using Web Audio API

class SoundEngine {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;

  constructor() {
    // AudioContext is initialized lazily on first user interaction to comply with browser autoplay policies.
  }

  private init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    return this.isMuted;
  }

  public getMuteStatus(): boolean {
    return this.isMuted;
  }

  private createOscillator(freq: number, type: OscillatorType, duration: number, volume: number) {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gainNode = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

    gainNode.gain.setValueAtTime(volume, this.ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);

    osc.connect(gainNode);
    gainNode.connect(this.ctx.destination);

    osc.start();
    osc.stop(this.ctx.currentTime + duration);
  }

  /**
   * Play a clean, futuristic click note
   */
  public playClick(isX: boolean) {
    const freq = isX ? 523.25 : 659.25; // C5 or E5
    this.createOscillator(freq, 'sine', 0.12, 0.15);
    // Subtle second octave layer
    setTimeout(() => {
      this.createOscillator(freq * 1.5, 'triangle', 0.06, 0.05);
    }, 15);
  }

  /**
   * Play a pleasant sweep for standard UI interactions (buttons, settings)
   */
  public playUISweep() {
    this.init();
    if (this.isMuted || !this.ctx) return;

    const duration = 0.25;
    const osc = this.ctx.createOscillator();
    const gainNode = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(250, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(800, this.ctx.currentTime + duration);

    gainNode.gain.setValueAtTime(0.08, this.ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);

    osc.connect(gainNode);
    gainNode.connect(this.ctx.destination);

    osc.start();
    osc.stop(this.ctx.currentTime + duration);
  }

  /**
   * Play an ascending, joyful chord on winning
   */
  public playWin() {
    const notes = [261.63, 329.63, 392.00, 523.25, 659.25]; // C4, E4, G4, C5, E5
    notes.forEach((freq, idx) => {
      setTimeout(() => {
        this.createOscillator(freq, 'sine', 0.5, 0.12 - idx * 0.01);
        this.createOscillator(freq * 1.005, 'triangle', 0.3, 0.03); // Subtle chorus
      }, idx * 95);
    });
  }

  /**
   * Play a mellow, slightly mysterious digital chord for a draw
   */
  public playDraw() {
    const notes = [293.66, 349.23, 440.00, 523.25]; // D4, F4, A4, C5 (D minor 7 feel)
    notes.forEach((freq, idx) => {
      setTimeout(() => {
        this.createOscillator(freq, 'sine', 0.6, 0.1);
      }, idx * 110);
    });
  }

  /**
   * Play a cute error or blocked noise
   */
  public playBlocked() {
    this.createOscillator(220, 'triangle', 0.15, 0.15);
    setTimeout(() => {
      this.createOscillator(185, 'triangle', 0.2, 0.12);
    }, 60);
  }
}

export const audio = new SoundEngine();
