/**
 * Intro sound effects, synthesised with Web Audio so there are no audio files to download.
 * Browsers keep an AudioContext suspended until the visitor clicks, taps or presses a key,
 * so nothing is heard until unlock() has been called from such an event.
 */

// Minor pentatonic, one step per letter, so the word climbs as it is spelled out.
const SCALE = [0, 3, 5, 7, 10, 12, 15, 17];
const semitones = (n: number) => 2 ** (n / 12);

export class IntroAudio {
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private reverb!: ConvolverNode;
  private noise!: AudioBuffer;
  private muted = false;

  constructor() {
    try {
      const ctx = new AudioContext();
      this.ctx = ctx;

      this.master = ctx.createGain();
      this.master.gain.value = 0.7;
      const limiter = ctx.createDynamicsCompressor();
      limiter.threshold.value = -10;
      limiter.ratio.value = 8;
      this.master.connect(limiter).connect(ctx.destination);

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
    } catch {
      this.ctx = null; // No Web Audio: the intro simply plays silently.
    }
  }

  get audible() {
    return this.ctx?.state === "running" && !this.muted;
  }

  /** Call from a click, tap or key press. */
  async unlock() {
    try {
      await this.ctx?.resume();
    } catch {
      /* still blocked: stay silent */
    }
    return this.audible;
  }

  setMuted(muted: boolean) {
    this.muted = muted;
    if (this.ctx) this.master.gain.setTargetAtTime(muted ? 0 : 0.7, this.ctx.currentTime, 0.02);
  }

  fadeOut(seconds: number) {
    if (this.ctx) this.master.gain.setTargetAtTime(0, this.ctx.currentTime, seconds / 3);
  }

  dispose() {
    if (this.ctx && this.ctx.state !== "closed") void this.ctx.close();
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
      this.tone(out, { from: 220 * pitch * ratio, gain: 0.16 / (i + 1), decay: 0.5 / (i * 0.6 + 1) }),
    );
    this.burst(out, { from: 5200, to: 1800, gain: 0.3, attack: 0.001, decay: 0.06, q: 0.7 });
  }

  /** Air rushing past as the words part and the portrait rises. */
  whoosh() {
    if (!this.audible) return;
    this.burst(this.panned(0), { from: 220, to: 3200, gain: 0.7, attack: 0.55, decay: 0.45, q: 1.2 });
  }

  /** Deep boom and a warm chord when the name appears. */
  finale() {
    if (!this.audible) return;
    const out = this.panned(0);
    this.tone(out, { from: 110, to: 30, gain: 1, decay: 1.3 });
    [0, 7, 12, 15, 19].forEach((step, i) =>
      this.tone(out, {
        from: 220 * semitones(step),
        gain: 0.09,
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
