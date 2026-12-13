let timeDisplay = document.getElementById("time");
let dateDisplay = document.getElementById("date");
let greetingDisplay = document.getElementById("greeting");
let days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday"
];
let months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
];

function updateClock() {
    let now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();
    let formattedTime =
        String(hours).padStart(2, "0") + ":" +
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");
    timeDisplay.textContent = formattedTime;
    updateDate(now);
    updateGreeting(hours);
}
function updateDate(now) {
    let day = days[now.getDay()];
    let date = now.getDate();
    let month = months[now.getMonth()];
    let year = now.getFullYear();
    dateDisplay.textContent =
        `${day}, ${date} ${month} ${year}`;
}
function updateGreeting(hours) {
    if (hours >= 5 && hours < 12) {
        greetingDisplay.textContent = "Good Morning";
    }
    else if (hours >= 12 && hours < 17) {
        greetingDisplay.textContent = "Good Afternoon";
    }
    else if (hours >= 17 && hours < 21) {
        greetingDisplay.textContent = "Good Evening";
    }
    else {
        greetingDisplay.textContent = "Good Night";
    }
}
updateClock();
let clockInterval = setInterval(updateClock, 1000);