export function startASineTone(audioCtx: AudioContext) {
  const oscillator = audioCtx.createOscillator();
  oscillator.type = "sawtooth";
  oscillator.frequency.setValueAtTime(420, audioCtx.currentTime);

  oscillator.connect(audioCtx.destination);
  oscillator.start();
  oscillator.stop(audioCtx.currentTime + 1);
}
