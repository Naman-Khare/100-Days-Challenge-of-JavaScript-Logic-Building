let birthDate = document.getElementById("birthDate");
let calculateBtn = document.getElementById("calculateBtn");
let error = document.getElementById("error");
let yearsOutput = document.getElementById("years");
let monthsOutput = document.getElementById("months");
let daysOutput = document.getElementById("days");
let message = document.getElementById("message");

calculateBtn.addEventListener("click", calculateAge);

function calculateAge() {
    if (birthDate.value === "") {
        error.textContent = "Please select your date of birth.";
        resetResult();
        return;
    }
    let [year, month, day] = birthDate.value.split("-").map(Number);
    let birth = new Date(year, month - 1, day);
    let today = new Date();
    today.setHours(0, 0, 0, 0);

    if (birth > today) {
        error.textContent = "Date of birth cannot be in the future.";
        resetResult();
        return;
    }
    let years = today.getFullYear() - birth.getFullYear();
    let months = today.getMonth() - birth.getMonth();
    let days = today.getDate() - birth.getDate();

    if (days < 0) {
        months--;
        let previousMonthDays = new Date(
            today.getFullYear(),
            today.getMonth(),
            0
        ).getDate();
        days += previousMonthDays;
    }
    if (months < 0) {
        years--;
        months += 12;
    }
    yearsOutput.textContent = years;
    monthsOutput.textContent = months;
    daysOutput.textContent = days;

    error.textContent = "";
    message.textContent = "Your age has been calculated successfully!";
}
function resetResult() {
    yearsOutput.textContent = "0";
    monthsOutput.textContent = "0";
    daysOutput.textContent = "0";
    message.textContent = "";
}
