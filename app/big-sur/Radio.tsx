"use client";

import { useEffect, useRef, useState } from "react";

// Two slow, unsynchronised swells and a continuous breeze, all generated locally.
function shore(ctx: AudioContext) {
  const noise = ctx.createBuffer(2, ctx.sampleRate * 5, ctx.sampleRate);
  for (let channel = 0; channel < 2; channel++) {
    const samples = noise.getChannelData(channel);
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
  }
  const master = ctx.createGain();
  master.gain.value = 0;
  master.connect(ctx.destination);
  for (const [hz, rate, level, pan] of [
    [420, 0.082, 0.14, -0.4],
    [980, 0.117, 0.075, 0.36],
    [1950, 0.027, 0.02, 0],
  ]) {
    const surf = ctx.createBufferSource();
    surf.buffer = noise;
    surf.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = hz;
    filter.Q.value = -4;
    const volume = ctx.createGain();
    volume.gain.value = level;
    const stereo = ctx.createStereoPanner();
    stereo.pan.value = pan;
    surf.connect(filter).connect(volume).connect(stereo).connect(master);
    const swell = ctx.createOscillator();
    swell.frequency.value = rate;
    const depth = ctx.createGain();
    depth.gain.value = level * 0.84;
    swell.connect(depth).connect(volume.gain);
    const sweep = ctx.createGain();
    sweep.gain.value = hz * 0.45;
    swell.connect(sweep).connect(filter.frequency);
    swell.start();
    surf.start(0, rate * 30);
  }
  return { context: ctx, gain: master.gain };
}

export default function Radio() {
  const audio = useRef<ReturnType<typeof shore> | null>(null);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);
  useEffect(
    () => () => {
      void audio.current?.context.close();
      audio.current = null;
    },
    [],
  );
  async function toggle() {
    if (audio.current) {
      const { gain, context } = audio.current;
      gain.setTargetAtTime(0, context.currentTime, 0.045);
      window.setTimeout(() => void context.close(), 220);
      audio.current = null;
      setPlaying(false);
      return;
    }
    let context: AudioContext | undefined;
    try {
      context = new AudioContext();
      const radio = shore(context);
      audio.current = radio;
      await radio.context.resume();
      if (audio.current !== radio) return;
      radio.gain.setTargetAtTime(0.8, radio.context.currentTime, 0.24);
      setError(false);
      setPlaying(true);
    } catch {
      if (audio.current?.context !== context && audio.current) return;
      audio.current = null;
      if (context && context.state !== "closed") void context.close();
      setError(true);
    }
  }
  return (
    <button
      aria-pressed={playing}
      aria-label={
        error ? "California Radio unavailable. Retry" : "California Radio"
      }
      title={
        error
          ? "Audio unavailable"
          : playing
            ? "Turn off California Radio"
            : "California Radio · Pacific surf & wind"
      }
      type="button"
      onClick={toggle}
    >
      <svg aria-hidden="true" viewBox="0 0 34 31" fill="none" stroke="#382d23">
        <path d="M7 10 26 2" strokeLinecap="round" />
        <rect x="2" y="9" width="30" height="19" rx="4" fill="#e88048" />
        <rect
          x="5"
          y="12"
          width="24"
          height="5"
          rx="1"
          fill={playing ? "#fff179" : "#ffe9b5"}
          strokeWidth="1"
        />
        <path d="M8 13v2m3-2v2m3-2v2m3-2v2m3-2v2m3-2v2m3-2v2" strokeWidth="1" />
        <path d="M6 21h12m-12 3h12" />
        <circle cx="25" cy="22.5" r="3" fill="#fff3cd" />
      </svg>
    </button>
  );
}
