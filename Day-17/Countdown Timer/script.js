let targetDate = document.getElementById("targetDate");
let startBtn = document.getElementById("startBtn");
let daysOutput = document.getElementById("days");
let hoursOutput = document.getElementById("hours");
let minutesOutput = document.getElementById("minutes");
let secondsOutput = document.getElementById("seconds");
let error = document.getElementById("error");
let message = document.getElementById("message");
let countdownInterval;

function startCountdown() {
    clearInterval(countdownInterval);
    if (targetDate.value === "") {
        error.textContent = "Please select a target date and time.";
        message.textContent = "";
        resetCountdown();
        return;
    }
    let target = new Date(targetDate.value).getTime();
    let now = new Date().getTime();

    if (target <= now) {
        error.textContent = "Please select a future date and time.";
        message.textContent = "";
        resetCountdown();
        return;
    }
    error.textContent = "";
    message.textContent = "Countdown is running!";
    updateCountdown();
    countdownInterval = setInterval(updateCountdown, 1000);
}

function updateCountdown() {
    let target = new Date(targetDate.value).getTime();
    let now = new Date().getTime();
    let difference = target - now;

    if (difference <= 0) {
        stopCountdown();
        message.textContent = "Time is up!";
        return;
    }
    let days = Math.floor(difference / (1000 * 60 * 60 * 24));
    let hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );
    let minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );
    let seconds = Math.floor(
        (difference / 1000) % 60
    );
    daysOutput.textContent = String(days).padStart(2, "0");
    hoursOutput.textContent = String(hours).padStart(2, "0");
    minutesOutput.textContent = String(minutes).padStart(2, "0");
    secondsOutput.textContent = String(seconds).padStart(2, "0");
}

function stopCountdown() {
    clearInterval(countdownInterval);
    countdownInterval = null;
}

function resetCountdown() {
    daysOutput.textContent = "00";
    hoursOutput.textContent = "00";
    minutesOutput.textContent = "00";
    secondsOutput.textContent = "00";
}

startBtn.addEventListener("click", startCountdown)