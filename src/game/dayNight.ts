import { TimeMode } from '../types';

/**
 * Lightweight Day/Night Cycle Controller.
 *
 * - Keeps `nightFactor` interpolated smoothly between 0 (Day) and 1 (Night)
 *   inside the canvas render loop without triggering 60fps React re-renders.
 * - Supports instant manual Day/Night toggling and an optional gentle auto-cycle.
 */
class DayNightManager {
  private mode: TimeMode = 'day';
  private autoCycle: boolean = false;
  private nightFactor: number = 0; // 0 = full day, 1 = full night
  private autoTimer: number = 0; // seconds elapsed in current auto phase
  private readonly AUTO_PHASE_DURATION = 75; // seconds per Day or Night when auto is enabled
  private listeners: Set<() => void> = new Set();

  public getMode(): TimeMode {
    return this.mode;
  }

  public isNight(): boolean {
    return this.mode === 'night';
  }

  public getAutoCycle(): boolean {
    return this.autoCycle;
  }

  public getNightFactor(): number {
    return this.nightFactor;
  }

  public setMode(mode: TimeMode) {
    if (this.mode === mode) return;
    this.mode = mode;
    this.autoTimer = 0;
    this.notify();
  }

  public toggleMode(): TimeMode {
    const next: TimeMode = this.mode === 'day' ? 'night' : 'day';
    this.setMode(next);
    return next;
  }

  public setAutoCycle(enabled: boolean) {
    if (this.autoCycle === enabled) return;
    this.autoCycle = enabled;
    this.autoTimer = 0;
    this.notify();
  }

  public toggleAutoCycle(): boolean {
    this.setAutoCycle(!this.autoCycle);
    return this.autoCycle;
  }

  /**
   * Called once per animation frame inside the Canvas loop.
   * `dtFrames` is normalized to 60fps frames (1 = 16.67ms).
   */
  public step(dtFrames: number): number {
    if (this.autoCycle) {
      this.autoTimer += dtFrames / 60;
      if (this.autoTimer >= this.AUTO_PHASE_DURATION) {
        this.autoTimer = 0;
        this.mode = this.mode === 'day' ? 'night' : 'day';
        this.notify();
      }
    }

    const target = this.mode === 'night' ? 1 : 0;
    const speed = 0.024 * dtFrames; // smooth ~1.2s transition
    if (Math.abs(target - this.nightFactor) <= speed) {
      this.nightFactor = target;
    } else {
      this.nightFactor += Math.sign(target - this.nightFactor) * speed;
    }
    return this.nightFactor;
  }

  public subscribe(callback: () => void): () => void {
    this.listeners.add(callback);
    return () => this.listeners.delete(callback);
  }

  private notify() {
    this.listeners.forEach(cb => cb());
  }
}

export const dayNightManager = new DayNightManager();
