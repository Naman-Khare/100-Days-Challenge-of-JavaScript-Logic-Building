// task - 1
let num1 = 25;
let num2 = 4;

calculateNumbers()
function calculateNumbers(){
    console.log(num1+num2);
    console.log(num1-num2);
    console.log(num1*num2);
    console.log(num1/num2);
    console.log(num1%num2);
    console.log(num1**num2);
    console.log(Math.max(num1,num2));
    console.log(Math.min(num1,num2));
}

// task - 2
let num = 7.6;
let value = 49;
let numbers = [12, 45, 7, 89, 23];

performMathOperations()
function performMathOperations(){
    Math.round(num);
    Math.floor(num);
    Math.ceil(num);
    Math.sqrt(value);
    Math.pow(num,2);
    Math.max(...numbers);
    Math.min(...numbers);
    Math.random();
}

// task - 3
generateRandomNumber();
function generateRandomNumber() {
    let random1 = Math.floor(Math.random() * 100) + 1;
    console.log("1-100:", random1);
    let dice = Math.floor(Math.random() * 6) + 1;
    console.log("Dice:", dice);
    let random2 = Math.floor(Math.random() * 101) + 100;
    console.log("100-200:", random2);
}