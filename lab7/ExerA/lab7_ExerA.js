let slideIndex = -1;

function showSlides() {
    const slides = document.getElementsByClassName("slide");

    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    slideIndex++;
    if (slideIndex >= slides.length) {
        slideIndex = 0;
    }

    slides[slideIndex].style.display = "block";
    setTimeout(showSlides, 3000);
}

showSlides();

let progress = 0;
const joinButton = document.getElementById("join");
const resetButton = document.getElementById("reset");
const progressBar = document.getElementById("bar");
const progressText = document.getElementById("progressText");
const fullMessage = document.getElementById("fullMessage");

function updateProgress() {
    progressBar.style.width = progress + "%";
    progressText.textContent = progress + "%";

    if (progress >= 100) {
        fullMessage.textContent = "Registration full!";
        joinButton.disabled = true;
    }
}

joinButton.addEventListener("click", function () {
    if (progress < 100) {
        progress += 10;
        updateProgress();
    }
});

resetButton.addEventListener("click", function () {
    progress = 0;
    fullMessage.textContent = "";
    joinButton.disabled = false;
    updateProgress();
});

const faqButtons = document.querySelectorAll(".collapsible");

faqButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const panel = button.nextElementSibling;
        panel.style.display = panel.style.display === "block" ? "none" : "block";
    });
});
