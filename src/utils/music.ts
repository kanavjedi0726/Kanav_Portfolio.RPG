/**
 * Dual-Mode RPG Background Music Engine.
 * 
 * Supports:
 * 1. User MP3 audio file at `/soundtrack.mp3` (in public/ folder).
 * 2. Automatic fallback to synthesized nostalgic chiptune ("Littleroot Breeze")
 *    via Web Audio API if `/soundtrack.mp3` is missing or fails to load.
 * 
 * Guarantees:
 * - NO autoplay on page load; starts only after user explicitly presses Play.
 * - Continuous playback across modals and portfolio overview mode.
 * - Strict single-instance audio management (zero duplicate audio streams).
 * - Full controls: Play/Pause, Mute/Unmute, and Volume Slider.
 */

interface Note {
  freq: number;
  duration: number; // in sixteenth-notes (1 = 0.178s at 84 BPM)
}

// Frequencies (Hz) for notes
const N = {
  REST: 0,
  G2: 98.00, A2: 110.00, B2: 123.47, C3: 130.81, D3: 146.83, E3: 164.81, Fs3: 185.00,
  G3: 196.00, A3: 220.00, B3: 246.94, C4: 261.63, D4: 293.66, E4: 329.63, Fs4: 369.99,
  G4: 392.00, A4: 440.00, B4: 493.88, C5: 523.25, D5: 587.33, E5: 659.25, Fs5: 739.99,
  G5: 783.99, A5: 880.00, B5: 987.77, C6: 1046.50, D6: 1174.66
};

// 16-bar original peaceful town progression in G Major
const MELODY_PHRASE: Note[] = [
  { freq: N.B4, duration: 4 },
  { freq: N.D5, duration: 4 },
  { freq: N.G5, duration: 6 },
  { freq: N.Fs5, duration: 2 },
  { freq: N.E5, duration: 4 },
  { freq: N.D5, duration: 4 },
  { freq: N.B4, duration: 4 },
  { freq: N.A4, duration: 4 },
  { freq: N.A4, duration: 4 },
  { freq: N.B4, duration: 4 },
  { freq: N.D5, duration: 4 },
  { freq: N.C5, duration: 4 },
  { freq: N.B4, duration: 8 },
  { freq: N.G4, duration: 8 },
  { freq: N.G4, duration: 4 },
  { freq: N.B4, duration: 4 },
  { freq: N.E5, duration: 6 },
  { freq: N.D5, duration: 2 },
  { freq: N.C5, duration: 4 },
  { freq: N.D5, duration: 4 },
  { freq: N.E5, duration: 4 },
  { freq: N.G5, duration: 4 },
  { freq: N.A4, duration: 4 },
  { freq: N.C5, duration: 4 },
  { freq: N.B4, duration: 4 },
  { freq: N.A4, duration: 4 },
  { freq: N.G4, duration: 12 },
  { freq: N.REST, duration: 4 },
  { freq: N.D5, duration: 4 },
  { freq: N.E5, duration: 4 },
  { freq: N.G5, duration: 6 },
  { freq: N.A5, duration: 2 },
  { freq: N.B5, duration: 4 },
  { freq: N.A5, duration: 4 },
  { freq: N.G5, duration: 4 },
  { freq: N.E5, duration: 4 },
  { freq: N.G5, duration: 4 },
  { freq: N.Fs5, duration: 4 },
  { freq: N.D5, duration: 4 },
  { freq: N.B4, duration: 4 },
  { freq: N.A4, duration: 8 },
  { freq: N.B4, duration: 8 },
  { freq: N.E5, duration: 4 },
  { freq: N.D5, duration: 4 },
  { freq: N.B4, duration: 4 },
  { freq: N.G4, duration: 4 },
  { freq: N.A4, duration: 4 },
  { freq: N.B4, duration: 4 },
  { freq: N.C5, duration: 4 },
  { freq: N.D5, duration: 4 },
  { freq: N.B4, duration: 4 },
  { freq: N.A4, duration: 4 },
  { freq: N.G4, duration: 4 },
  { freq: N.A4, duration: 4 },
  { freq: N.G4, duration: 12 },
  { freq: N.REST, duration: 4 }
];

const CHORD_PROGRESSION = [
  [N.G3, N.B3, N.D4, N.G4],
  [N.C3, N.E3, N.G3, N.C4],
  [N.D3, N.Fs3, N.A3, N.D4],
  [N.G3, N.B3, N.D4, N.B3],
  [N.E3, N.G3, N.B3, N.E4],
  [N.C3, N.E3, N.G3, N.C4],
  [N.A2, N.C3, N.E3, N.Fs3],
  [N.G3, N.B3, N.D4, N.G3],
  [N.G3, N.B3, N.D4, N.G4],
  [N.E3, N.G3, N.B3, N.E4],
  [N.C3, N.E3, N.G3, N.C4],
  [N.D3, N.Fs3, N.A3, N.D4],
  [N.E3, N.G3, N.B3, N.G4],
  [N.C3, N.E3, N.G3, N.C4],
  [N.D3, N.Fs3, N.A3, N.C4],
  [N.G3, N.B3, N.D4, N.G3]
];

const SIXTEENTH_SEC = 60 / 84 / 4; // ~0.1785 seconds per sixteenth note

class BackgroundMusicManager {
  // HTML5 Audio for /soundtrack.mp3
  private audioElement: HTMLAudioElement | null = null;
  private audioSrc = '/soundtrack.mp3';
  private isUsingAudioFile: boolean = false;
  private audioFileFailed: boolean = false;

  // Web Audio API for Chiptune Synthesizer Fallback
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timerId: number | null = null;
  private melodyStepIndex: number = 0;
  private stepInNote: number = 0;
  private currentSixteenth: number = 0;

  // Playback state
  private isPlayingState: boolean = false;
  private volume: number = 0.28; // Gentle default volume
  private isMuted: boolean = false;
  private listeners: Set<() => void> = new Set();

  constructor() {
    // Music is OFF by default; starts only upon user action
  }

  private initAudioElement() {
    if (!this.audioElement && typeof window !== 'undefined') {
      try {
        const audio = new Audio();
        audio.src = this.audioSrc;
        audio.loop = true;
        audio.preload = 'auto';
        audio.volume = this.isMuted ? 0 : this.volume;
        audio.muted = this.isMuted;

        audio.addEventListener('error', () => {
          // If the audio file fails (e.g. 404 or unsupported format), fall back immediately
          this.audioFileFailed = true;
          if (this.isPlayingState) {
            this.fallbackToSynthesizer();
          }
        });

        this.audioElement = audio;
      } catch {
        this.audioFileFailed = true;
      }
    }
  }

  private initCtx() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : this.volume, this.ctx.currentTime);
        this.masterGain.connect(this.ctx.destination);
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public isPlaying(): boolean {
    return this.isPlayingState;
  }

  public getVolume(): number {
    return this.volume;
  }

  public getIsMuted(): boolean {
    return this.isMuted;
  }

  // Check whether audio file exists without spamming console on fallback
  public isUsingFile(): boolean {
    return this.isUsingAudioFile;
  }

  public getTrackTitle(): string {
    return this.isUsingAudioFile ? "Town Soundtrack" : "Littleroot Breeze";
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));

    // Update HTML5 audio volume
    if (this.audioElement) {
      this.audioElement.volume = this.isMuted ? 0 : this.volume;
    }

    // Update Web Audio synthesizer volume
    if (this.masterGain && this.ctx && !this.isMuted) {
      this.masterGain.gain.linearRampToValueAtTime(this.volume, this.ctx.currentTime + 0.05);
    }

    this.notify();
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;

    if (this.audioElement) {
      this.audioElement.muted = this.isMuted;
      this.audioElement.volume = this.isMuted ? 0 : this.volume;
    }

    if (this.masterGain && this.ctx) {
      const targetGain = this.isMuted ? 0 : this.volume;
      this.masterGain.gain.linearRampToValueAtTime(targetGain, this.ctx.currentTime + 0.05);
    }

    this.notify();
    return this.isMuted;
  }

  public play() {
    if (this.isPlayingState) return;
    this.isPlayingState = true;

    // First attempt to play custom file if not previously marked failed
    if (!this.audioFileFailed) {
      this.initAudioElement();
      if (this.audioElement) {
        this.audioElement.volume = this.isMuted ? 0 : this.volume;
        this.audioElement.muted = this.isMuted;

        const playPromise = this.audioElement.play();
        if (playPromise !== undefined) {
          playPromise.then(() => {
            // Guard against race condition if user paused while play() was pending
            if (!this.isPlayingState) {
              this.stopAudioElement();
              return;
            }
            // Successfully started playing audio file!
            this.isUsingAudioFile = true;
            this.stopSynth();
            this.notify();
          }).catch(() => {
            // Error starting audio file (e.g. 404 or unplayable), fall back to synth
            if (this.isPlayingState) {
              this.fallbackToSynthesizer();
            }
          });
          return;
        }
      }
    }

    // Direct fallback if audio element unavailable
    this.fallbackToSynthesizer();
  }

  private fallbackToSynthesizer() {
    this.stopAudioElement();
    this.isUsingAudioFile = false;

    if (!this.isPlayingState) return;

    this.initCtx();
    if (this.ctx && this.masterGain) {
      this.stopSynth();
      this.scheduleLoop();
    }
    this.notify();
  }

  public pause() {
    if (!this.isPlayingState) return;
    this.isPlayingState = false;

    this.stopAudioElement();
    this.stopSynth();

    this.notify();
  }

  public toggle() {
    if (this.isPlayingState) {
      this.pause();
    } else {
      this.play();
    }
  }

  private stopAudioElement() {
    if (this.audioElement) {
      try {
        this.audioElement.pause();
      } catch {}
    }
  }

  private stopSynth() {
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  public subscribe(callback: () => void): () => void {
    this.listeners.add(callback);
    return () => this.listeners.delete(callback);
  }

  private notify() {
    this.listeners.forEach(cb => cb());
  }

  // Synthesizer voice generator
  private playVoice(freq: number, startTime: number, duration: number, type: OscillatorType, gainVal: number, filterFreq = 2400) {
    if (!this.ctx || !this.masterGain || freq <= 0) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(filterFreq, startTime);

      osc.type = type;
      osc.frequency.setValueAtTime(freq, startTime);

      if (type === 'triangle' && freq > 300) {
        const lfo = this.ctx.createOscillator();
        const lfoGain = this.ctx.createGain();
        lfo.frequency.setValueAtTime(5, startTime);
        lfoGain.gain.setValueAtTime(2.5, startTime);
        lfo.connect(osc.frequency);
        lfo.start(startTime + 0.15);
        lfo.stop(startTime + duration);
      }

      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(gainVal, startTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);

      osc.start(startTime);
      osc.stop(startTime + duration);
    } catch {}
  }

  private scheduleLoop = () => {
    if (!this.isPlayingState || !this.ctx || this.isUsingAudioFile) return;

    const now = this.ctx.currentTime;
    const barIndex = Math.floor((this.currentSixteenth / 16) % CHORD_PROGRESSION.length);
    const chord = CHORD_PROGRESSION[barIndex];
    const sixteenthInBar = this.currentSixteenth % 16;

    // Melody Note
    const currentMelodyNote = MELODY_PHRASE[this.melodyStepIndex];
    if (this.stepInNote === 0 && currentMelodyNote && currentMelodyNote.freq > 0) {
      const durSec = currentMelodyNote.duration * SIXTEENTH_SEC * 0.92;
      this.playVoice(currentMelodyNote.freq, now, durSec, 'triangle', 0.18, 2600);
    }

    // Arpeggiated Chords
    const arpNote = chord[sixteenthInBar % 4];
    if (arpNote) {
      this.playVoice(arpNote, now, SIXTEENTH_SEC * 0.85, 'sine', 0.08, 1800);
    }

    // Bass
    if (sixteenthInBar === 0 || sixteenthInBar === 8) {
      const rootBass = chord[0] / 2;
      this.playVoice(rootBass, now, SIXTEENTH_SEC * 3.8, 'triangle', 0.16, 750);
    }

    // Offbeat brush
    if (sixteenthInBar === 4 || sixteenthInBar === 12) {
      this.playBrush(now);
    }

    this.stepInNote++;
    if (currentMelodyNote && this.stepInNote >= currentMelodyNote.duration) {
      this.stepInNote = 0;
      this.melodyStepIndex = (this.melodyStepIndex + 1) % MELODY_PHRASE.length;
    }

    this.currentSixteenth = (this.currentSixteenth + 1) % (CHORD_PROGRESSION.length * 16);

    this.timerId = window.setTimeout(this.scheduleLoop, SIXTEENTH_SEC * 1000);
  };

  private playBrush(startTime: number) {
    if (!this.ctx || !this.masterGain) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      filter.type = 'highpass';
      filter.frequency.setValueAtTime(3500, startTime);

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(140, startTime);

      gain.gain.setValueAtTime(0.015, startTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.04);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);

      osc.start(startTime);
      osc.stop(startTime + 0.04);
    } catch {}
  }
}

export const musicManager = new BackgroundMusicManager();
