/**
 * The site's sound effects, synthesised with Web Audio so there are no audio files to download.
 * Browsers keep an AudioContext suspended until the visitor clicks, taps or presses a key,
 * so nothing is heard until unlock() has been called from such an event.
 */

// Minor pentatonic, one step per letter, so the word climbs as it is spelled out.
const SCALE = [0, 3, 5, 7, 10, 12, 15, 17];
const semitones = (n: number) => 2 ** (n / 12);

const MUTED_KEY = "site-muted";
const VOLUME = 1;

class SiteAudio {
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private reverb!: ConvolverNode;
  private noise!: AudioBuffer;
  private muted = localStorage.getItem(MUTED_KEY) === "1";
  private listeners = new Set<() => void>();

  constructor() {
    try {
      const ctx = new AudioContext();
      this.ctx = ctx;

      this.master = ctx.createGain();
      this.master.gain.value = this.muted ? 0 : VOLUME;
      const limiter = ctx.createDynamicsCompressor();
      limiter.threshold.value = -10;
      limiter.ratio.value = 20;
      limiter.attack.value = 0.001;
      // The limiter lets the very start of a hit through, so leave it some room.
      const output = ctx.createGain();
      output.gain.value = 0.78;
      this.master.connect(limiter).connect(output).connect(ctx.destination);

      this.noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
      const samples = this.noise.getChannelData(0);
      for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;

      // A decaying burst of noise works as a large-hall impulse response.
      const length = Math.floor(ctx.sampleRate * 1.8);
      const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
      for (let ch = 0; ch < 2; ch++) {
        const data = impulse.getChannelData(ch);
        for (let i = 0; i < length; i++) {
          data[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 3;
        }
      }
      this.reverb = ctx.createConvolver();
      this.reverb.buffer = impulse;
      const wet = ctx.createGain();
      wet.gain.value = 0.35;
      this.reverb.connect(wet).connect(this.master);
      ctx.addEventListener("statechange", this.notify);
    } catch {
      this.ctx = null; // No Web Audio: the intro simply plays silently.
    }
  }

  /** For useSyncExternalStore. */
  subscribe = (listener: () => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };
  isAudible = () => this.audible;
  private notify = () => this.listeners.forEach((listener) => listener());

  get audible() {
    return this.ctx?.state === "running" && !this.muted;
  }

  /** Call from a click, tap or key press. */
  async unlock() {
    try {
      if (this.ctx?.state !== "running") await this.ctx?.resume();
    } catch {
      /* still blocked: stay silent */
    }
  }

  /** For buttons that promise sound: also undoes a mute kept from an earlier visit. Call it from a click. */
  async turnOn() {
    // Safari on iPhone: keep playing when the ring switch is set to silent.
    const { audioSession } = navigator as Navigator & { audioSession?: { type: string } };
    if (audioSession) audioSession.type = "playback";
    this.setMuted(false);
    await this.unlock();
  }

  setMuted(muted: boolean) {
    this.muted = muted;
    localStorage.setItem(MUTED_KEY, muted ? "1" : "0");
    if (this.ctx) this.master.gain.setTargetAtTime(muted ? 0 : VOLUME, this.ctx.currentTime, 0.02);
    this.notify();
  }

  /** Loads the sound of a clip. It runs through the site's own output, which the visitor has already switched on. */
  async load(url: string) {
    const response = await fetch(url);
    if (!this.ctx || !response.ok) return null;
    return this.ctx.decodeAudioData(await response.arrayBuffer());
  }

  /** Plays a loaded sound from some way in. Returns how to stop it, without a click. */
  play(sound: AudioBuffer, from: number) {
    if (!this.audible || !this.ctx || from >= sound.duration) return () => {};
    const { ctx } = this;
    const source = ctx.createBufferSource();
    source.buffer = sound;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.8, ctx.currentTime + 0.05);
    source.connect(gain).connect(this.master);
    source.start(0, from);
    return () => {
      gain.gain.setTargetAtTime(0, ctx.currentTime, 0.06);
      source.stop(ctx.currentTime + 0.4);
    };
  }

  /** Button press. */
  tap() {
    if (!this.audible) return;
    this.tone(this.panned(0), { from: 520, to: 780, gain: 0.4, decay: 0.1, type: "triangle" });
  }

  /** Skill tiles play like a xylophone. */
  note(index: number, pan: number) {
    if (!this.audible) return;
    const pitch = 440 * semitones(SCALE[index % SCALE.length]);
    const out = this.panned(pan);
    this.tone(out, { from: pitch, gain: 0.3, decay: 0.35 });
    this.tone(out, { from: pitch * 4, gain: 0.08, decay: 0.12 });
  }

  /** Turning to another project. */
  flip(direction: number) {
    if (!this.audible) return;
    this.burst(this.panned(direction * 0.4), {
      from: direction > 0 ? 500 : 1900,
      to: direction > 0 ? 1900 : 500,
      gain: 1.2,
      attack: 0.08,
      decay: 0.2,
      q: 1.4,
    });
  }

  /** Coming out on the other side of the O. */
  arrive() {
    if (!this.audible) return;
    const out = this.panned(0);
    this.tone(out, { from: 130, to: 34, gain: 0.8, decay: 0.7 });
    [0, 7, 12].forEach((step, i) =>
      this.tone(out, { from: 330 * semitones(step), gain: 0.17, attack: 0.02 + i * 0.05, decay: 1, type: "triangle" }),
    );
  }

  /** One letter landing: sub thump, metal ring and a short click. */
  letter(index: number, pan: number) {
    if (!this.audible) return;
    const out = this.panned(pan);
    const row = Math.floor(index / SCALE.length);
    const pitch = semitones(SCALE[index % SCALE.length] + row * 5);

    this.tone(out, { from: 150, to: 42, gain: 0.8, decay: 0.24 });
    // Inharmonic partials are what make it read as metal rather than a bell.
    [1, 2.76, 5.4, 8.93].forEach((ratio, i) =>
      this.tone(out, { from: 220 * pitch * ratio, gain: 0.36 / (i + 1), decay: 0.5 / (i * 0.6 + 1) }),
    );
    this.burst(out, { from: 5200, to: 1800, gain: 0.55, attack: 0.001, decay: 0.06, q: 0.7 });
  }

  /** Air rushing past as the words part and the portrait rises. */
  whoosh() {
    if (!this.audible) return;
    this.burst(this.panned(0), { from: 220, to: 3200, gain: 1.3, attack: 0.55, decay: 0.45, q: 1.2 });
  }

  /** Deep boom and a warm chord when the name appears. */
  finale() {
    if (!this.audible) return;
    const out = this.panned(0);
    this.tone(out, { from: 110, to: 30, gain: 1, decay: 1.3 });
    [0, 7, 12, 15, 19].forEach((step, i) =>
      this.tone(out, {
        from: 220 * semitones(step),
        gain: 0.19,
        attack: 0.04 + i * 0.05,
        decay: 2.2,
        type: "triangle",
      }),
    );
  }

  private panned(pan: number) {
    const node = this.ctx!.createStereoPanner();
    node.pan.value = pan;
    node.connect(this.master);
    node.connect(this.reverb);
    return node;
  }

  private envelope(out: AudioNode, gain: number, attack: number, decay: number) {
    const now = this.ctx!.currentTime;
    const node = this.ctx!.createGain();
    node.gain.setValueAtTime(0.0001, now);
    node.gain.exponentialRampToValueAtTime(gain, now + attack);
    node.gain.exponentialRampToValueAtTime(0.0001, now + attack + decay);
    node.connect(out);
    return { node, now, end: now + attack + decay };
  }

  private tone(
    out: AudioNode,
    o: { from: number; to?: number; gain: number; attack?: number; decay: number; type?: OscillatorType },
  ) {
    const { node, now, end } = this.envelope(out, o.gain, o.attack ?? 0.003, o.decay);
    const osc = this.ctx!.createOscillator();
    osc.type = o.type ?? "sine";
    osc.frequency.setValueAtTime(o.from, now);
    if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to, end);
    osc.connect(node);
    osc.start(now);
    osc.stop(end);
  }

  private burst(
    out: AudioNode,
    o: { from: number; to: number; gain: number; attack: number; decay: number; q: number },
  ) {
    const { node, now, end } = this.envelope(out, o.gain, o.attack, o.decay);
    const source = this.ctx!.createBufferSource();
    source.buffer = this.noise;
    source.loop = true;
    const filter = this.ctx!.createBiquadFilter();
    filter.type = "bandpass";
    filter.Q.value = o.q;
    filter.frequency.setValueAtTime(o.from, now);
    filter.frequency.exponentialRampToValueAtTime(o.to, end);
    source.connect(filter).connect(node);
    source.start(now);
    source.stop(end);
  }
}

export const siteAudio = new SiteAudio();
