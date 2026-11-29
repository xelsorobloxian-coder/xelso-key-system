// Xelso Key System — client-side key reveal.
const XELSO_KEY = "XelsoRobloxianKeyHussValleyScript9";

const unlockBtn = document.getElementById("unlockBtn");
const copyBtn = document.getElementById("copyBtn");
const keyDisplay = document.getElementById("keyDisplay");
const statusText = document.getElementById("statusText");
const cardTitle = document.getElementById("cardTitle");
const cardDescription = document.getElementById("cardDescription");
const cardIcon = document.getElementById("cardIcon");

unlockBtn.addEventListener("click", () => {
    keyDisplay.textContent = XELSO_KEY;
    cardTitle.textContent = "Your Key";
    cardDescription.textContent = "Your Xelso key is displayed below.";
    cardIcon.textContent = "🔓";
    statusText.textContent = "Key revealed. Use the Copy Key button to copy it.";
    unlockBtn.hidden = true;
    copyBtn.hidden = false;
});

copyBtn.addEventListener("click", async () => {
    try {
        await navigator.clipboard.writeText(XELSO_KEY);
        statusText.textContent = "Key copied to clipboard!";
        copyBtn.textContent = "COPIED ✓";
    } catch (error) {
        statusText.textContent = "Copy was blocked by your browser. Select the key and copy it manually.";
    }
});
