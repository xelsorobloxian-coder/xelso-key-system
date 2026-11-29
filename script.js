
const unlockBtn = document.getElementById("unlockBtn");
const statusText = document.getElementById("statusText");

unlockBtn.addEventListener("click", () => {
    statusText.textContent =
        "Verification integration is not connected yet.";

    unlockBtn.textContent = "COMING SOON";
    unlockBtn.disabled = true;
    unlockBtn.style.opacity = "0.6";
});