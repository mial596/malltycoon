
type SoundEffect = 'click' | 'sale' | 'error' | 'day_start' | 'delivery';

class AudioManager {
  private audioContext: AudioContext | null = null;

  constructor() { }

  public init() {
    if (!this.audioContext) {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioContextClass) {
        this.audioContext = new AudioContextClass();
      }
    }
  }

  public play(effect: SoundEffect) {
    if (!this.audioContext) return;
    if (this.audioContext.state === 'suspended') {
      this.audioContext.resume().catch(() => {});
    }

    const ctx = this.audioContext;
    const t = ctx.currentTime;

    switch (effect) {
      case 'click':
        // Soft rounded blip
        this.playTone(600, 'sine', t, 0.05, 0.03);
        break;
      case 'sale':
        // High fidelity "Ding"
        this.playTone(987.77, 'sine', t, 0.2, 0.04); // B5
        this.playTone(1318.51, 'sine', t + 0.05, 0.4, 0.03); // E6
        break;
      case 'error':
        // Soft dull thud
        this.playTone(120, 'sine', t, 0.3, 0.08);
        break;
      case 'day_start':
        // Uplifting chime
        this.playTone(523.25, 'sine', t, 0.2, 0.03); // C5
        this.playTone(659.25, 'sine', t + 0.15, 0.2, 0.03); // E5
        this.playTone(783.99, 'sine', t + 0.3, 0.6, 0.03); // G5
        break;
      case 'delivery':
        // Double notification chime
        this.playTone(440, 'sine', t, 0.1, 0.03);
        this.playTone(554.37, 'sine', t + 0.12, 0.3, 0.03);
        break;
    }
  }

  private playTone(freq: number, type: OscillatorType, startTime: number, duration: number, volume: number) {
    if (!this.audioContext) return;

    const osc = this.audioContext.createOscillator();
    const gain = this.audioContext.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    osc.connect(gain);
    gain.connect(this.audioContext.destination);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.1);
  }
}

export const audioManager = new AudioManager();
