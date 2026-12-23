const button = document.querySelector("button");
const status = document.querySelector("#status");
let paused;

function render(value) {
    paused = value === true;
    status.dataset.active = String(!paused);
    status.textContent = paused ? "Paused" : "Active";
    button.textContent = paused ? "Resume dark mode" : "Pause dark mode";
}

async function update() {
    const initial = paused === undefined;
    button.disabled = true;
    try {
        if (paused !== undefined) {
            await browser.storage.local.set({ paused: !paused });
        }
        const settings = await browser.storage.local.get("paused");
        render(settings.paused);
    } catch {
        paused = undefined;
        delete status.dataset.active;
        status.textContent = "Unavailable";
        button.textContent = "Try again";
    } finally {
        button.disabled = false;
        if (initial) button.focus();
    }
}

button.addEventListener("click", update);
update();
