const app = document.querySelector<HTMLDivElement>("#app");

if (!app) {
    throw new Error("Application root not found");
}

app.innerHTML = `
    <main>
        <h1>NAAMCHEEN</h1>
        <p>Arcade Audio Reconstruction Lab</p>
        <p>Project initialized.</p>
    </main>
`;
