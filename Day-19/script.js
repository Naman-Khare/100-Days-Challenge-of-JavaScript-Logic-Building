let timeDisplay = document.getElementById("timeDisplay");
let startBtn = document.getElementById("startBtn");
let pauseBtn = document.getElementById("pauseBtn");
let resetBtn = document.getElementById("resetBtn");
let status = document.getElementById("status");
let message = document.getElementById("message");
let modeButtons = document.querySelectorAll(".mode");

let remainingTime = 1500;
let timerInterval = null;
let isRunning = false;
let selectedMode = "focus";

function updateTimer() {
    let minutes = Math.floor(remainingTime / 60);
    let seconds = remainingTime % 60;
    timeDisplay.textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");
}
function startTimer() {
    if (isRunning) {
        return;
    }
    if (remainingTime <= 0) {
        message.textContent = "Please reset the timer first.";
        return;
    }
    isRunning = true;
    status.textContent = "Timer Running";
    message.textContent = "";

    timerInterval = setInterval(function () {
        remainingTime--;
        updateTimer();
        if (remainingTime <= 0) {
            timerComplete();
        }

    }, 1000);
}
function pauseTimer() {
    if (!isRunning) {
        return;
    }
    clearInterval(timerInterval);
    timerInterval = null;
    isRunning = false;
    status.textContent = "Timer Paused";
    message.textContent = "Take your time. Resume when ready.";
}
function resetTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
    isRunning = false;
    if (selectedMode === "focus") {
        remainingTime = 1500;
    }
    else if (selectedMode === "short") {
        remainingTime = 300;
    }
    else if (selectedMode === "long") {
        remainingTime = 900;
    }
    updateTimer();
    status.textContent = "Ready to focus?";
    message.textContent = "";
}
function selectMode(event) {
    if (isRunning) {
        pauseTimer();
    }
    let clickedButton = event.currentTarget;
    selectedMode = clickedButton.dataset.mode;
    remainingTime = Number(clickedButton.dataset.time);
    modeButtons.forEach(function (button) {
        button.classList.remove("active");
    });
    clickedButton.classList.add("active");
    updateTimer();
    status.textContent = "Ready to start?";
    message.textContent = "";
}
function timerComplete() {
    clearInterval(timerInterval);
    timerInterval = null;
    isRunning = false;
    remainingTime = 0;
    updateTimer();
    status.textContent = "Session Completed!";
    message.textContent = "Great work! You completed your session.";
}
startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);
modeButtons.forEach(function (button) {
    button.addEventListener("click", selectMode);
});

updateTimer();