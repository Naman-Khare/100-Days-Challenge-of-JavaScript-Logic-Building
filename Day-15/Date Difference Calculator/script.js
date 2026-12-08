let startDate = document.getElementById("startDate");
let endDate = document.getElementById("endDate");
let calculateBtn = document.getElementById("calculateBtn");
let error = document.getElementById("error");
let days = document.getElementById("days");
let message = document.getElementById("message");

calculateBtn.addEventListener("click", calculateDifference);

function calculateDifference() {
    let start = new Date(startDate.value);
    let end = new Date(endDate.value);
    if (startDate.value === "" || endDate.value === "") {
        error.textContent = "Please select both dates.";
        message.textContent = "";
        days.textContent = "0";
        return;
    }
    if (start > end) {
        error.textContent = "Start date cannot be after end date.";
        message.textContent = "";
        days.textContent = "0";
        return;
    }
    let difference = end.getTime() - start.getTime();
    let totalDays = difference / (1000 * 60 * 60 * 24);
    days.textContent = totalDays;
    error.textContent = "";
    message.textContent = "Date difference calculated successfully!";
}
