let minNumber = document.getElementById("minNumber");
let maxNumber = document.getElementById("maxNumber");
let generateBtn = document.getElementById("generateBtn");
let diceBtn = document.getElementById("diceBtn");
let result = document.getElementById("result");
let message = document.getElementById("message");
let error = document.getElementById("error");

generateBtn.addEventListener("click",generateRandomNumber);
diceBtn.addEventListener("click",rollDice)

function generateRandomNumber(){
    let minValue = Number(minNumber.value);
    let maxValue = Number(maxNumber.value);

    if(minNumber.value === "" || maxNumber.value === ""){
        error.textContent = "Please Enter the Number."
    } else if(minValue>maxValue){
        error.textContent = "Please Enter the Valid Values."
    } else {
        let iResult = Math.floor(Math.random() * (maxValue - minValue + 1)) + minValue;
        result.textContent = iResult;
        message.textContent = "";
        error.textContent = "";
    }
}

function rollDice(){
    let resultI = Math.floor((Math.random() * 6) + 1);
    result.textContent = resultI;
    message.textContent = "";
    error.textContent = "";
}