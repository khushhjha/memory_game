// Simple sound effects using Web Audio API
class SoundEffects {
  constructor() {
    this.audioContext = null;
    this.enabled = true;
    this.initAudioContext();
  }

  initAudioContext() {
    try {
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
    } catch (error) {
      console.log('Web Audio API not supported');
      this.enabled = false;
    }
  }

  // Create a simple tone
  createTone(frequency, duration, type = 'sine') {
    if (!this.enabled || !this.audioContext) return;

    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(this.audioContext.destination);

    oscillator.frequency.value = frequency;
    oscillator.type = type;

    gainNode.gain.setValueAtTime(0.1, this.audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration);

    oscillator.start(this.audioContext.currentTime);
    oscillator.stop(this.audioContext.currentTime + duration);
  }

  // Sound effects
  playFlip() {
    this.createTone(800, 0.1, 'square');
  }

  playMatch() {
    // Play a pleasant chord for matches
    this.createTone(523.25, 0.3, 'sine'); // C5
    setTimeout(() => this.createTone(659.25, 0.3, 'sine'), 50); // E5
    setTimeout(() => this.createTone(783.99, 0.3, 'sine'), 100); // G5
  }

  playWin() {
    // Victory fanfare
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    notes.forEach((note, index) => {
      setTimeout(() => this.createTone(note, 0.4, 'sine'), index * 100);
    });
  }

  playError() {
    this.createTone(200, 0.2, 'sawtooth');
  }

  toggle() {
    this.enabled = !this.enabled;
    return this.enabled;
  }
}

export const soundEffects = new SoundEffects();