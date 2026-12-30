import { startASineTone } from "./audio/oscillators/Oscillator";
const app = document.querySelector<HTMLDivElement>("#app");

if (!app) {
    throw new Error("Application root not found");
}

app.innerHTML = `
    <main>
        <h1>NAAMCHEEN</h1>
        <p>Arcade Audio Reconstruction Lab</p>
        <p>Project initialized.</p>
        <button id="play-tone">Play tone</button>
    </main>
`;

const audioCtx = new AudioContext();

document.getElementById("play-tone")?.addEventListener("click", () => {
  audioCtx.resume();
  startASineTone(audioCtx)
});
