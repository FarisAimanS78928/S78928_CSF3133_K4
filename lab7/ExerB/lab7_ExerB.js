const requiredFields = [
    document.getElementById("name"),
    document.getElementById("email"),
    document.getElementById("phone"),
    document.getElementById("activity")
];

const progressBar = document.getElementById("progressBar");
const progressContainer = document.querySelector(".progress-container");
const progressText = document.getElementById("progressText");
const readyMessage = document.getElementById("readyMessage");
const signupForm = document.getElementById("signupForm");

function updateProgress() {
    let filledFields = 0;

    requiredFields.forEach(function (field) {
        if (field.value.trim() !== "") {
            filledFields++;
        }
    });

    const percentage = filledFields * 25;
    progressBar.style.width = percentage + "%";
    progressContainer.setAttribute("aria-valuenow", percentage);
    progressText.textContent = percentage + "%";
    readyMessage.textContent =
        percentage === 100 ? "Ready to submit!" : "";
}

requiredFields.forEach(function (field) {
    field.addEventListener("input", updateProgress);
    field.addEventListener("change", updateProgress);
});

signupForm.addEventListener("submit", function (event) {
    event.preventDefault();
});
