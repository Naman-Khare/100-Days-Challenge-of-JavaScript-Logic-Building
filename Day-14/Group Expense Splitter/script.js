let bill = document.getElementById("bill");
let people = document.getElementById("people");
let tip = document.getElementById("tip");
let splitBtn = document.getElementById("splitBtn");
let error = document.getElementById("error");
let originalBill = document.getElementById("originalBill");
let tipAmount = document.getElementById("tipAmount");
let totalBill = document.getElementById("totalBill");
let perPerson = document.getElementById("perPerson");
let message = document.getElementById("message");

splitBtn.addEventListener("click", splitBill);

function splitBill() {
    let iBill = Number(bill.value);
    let iPeople = Number(people.value);
    let iTip = Number(tip.value);

    if (
        bill.value === "" ||
        people.value === "" ||
        tip.value === ""
    ) {
        error.textContent = "Please fill in all fields.";
        message.textContent = "";
        return;
    }
    if (iBill <= 0) {
        error.textContent = "Bill must be greater than zero.";
        return;
    }
    if (!Number.isInteger(iPeople) || iPeople <= 0) {
        error.textContent = "Enter a valid number of people.";
        return;
    }
    if (iTip < 0 || iTip > 100) {
        error.textContent = "Tip must be between 0 and 100%.";
        return;
    }

    let tipValue = (iBill * iTip) / 100;
    let iTotal = iBill + tipValue;
    let amntT = iTotal / iPeople;

    originalBill.textContent = iBill.toFixed(2);
    tipAmount.textContent = tipValue.toFixed(2);
    totalBill.textContent = iTotal.toFixed(2);
    perPerson.textContent = amntT.toFixed(2);

    error.textContent = "";
    message.textContent = "Bill successfully split!";
}
