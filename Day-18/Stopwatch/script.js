let minutesOutput = document.getElementById("minutes");
let secondsOutput = document.getElementById("seconds");
let millisecondsOutput = document.getElementById("milliseconds");
let startBtn = document.getElementById("startBtn");
let pauseBtn = document.getElementById("pauseBtn");
let resetBtn = document.getElementById("resetBtn");
let message = document.getElementById("message");

let elapsedTime = 0;
let startTime = 0;
let timerInterval = null;
let isRunning = false;

function startStopwatch() {
    if (isRunning) {
        return;
    }
    isRunning = true;
    startTime = Date.now();
    timerInterval = setInterval(updateDisplay, 10);
    message.textContent = "Stopwatch Running";
}

function pauseStopwatch() {
    if (!isRunning) {
        return;
    }
    elapsedTime += Date.now() - startTime;
    clearInterval(timerInterval);
    timerInterval = null;
    isRunning = false;
    updateDisplay();
    message.textContent = "Stopwatch Paused";
}

function resetStopwatch() {
    clearInterval(timerInterval);
    elapsedTime = 0;
    startTime = 0;
    timerInterval = null;
    isRunning = false;
    updateDisplay();
    message.textContent = "Ready to start?";
}

function updateDisplay() {
    let totalTime = elapsedTime;
    if (isRunning) {
        totalTime += Date.now() - startTime;
    }
    let minutes = Math.floor(totalTime / 60000);
    let seconds = Math.floor((totalTime / 1000) % 60);
    let milliseconds = Math.floor((totalTime % 1000) / 10);
    minutesOutput.textContent = String(minutes).padStart(2, "0");
    secondsOutput.textContent = String(seconds).padStart(2, "0");
    millisecondsOutput.textContent = String(milliseconds).padStart(2, "0");
}

startBtn.addEventListener("click", startStopwatch);
pauseBtn.addEventListener("click", pauseStopwatch);
resetBtn.addEventListener("click", resetStopwatch);