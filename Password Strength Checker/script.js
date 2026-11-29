let iPassword = document.getElementById("password");
let progressBar = document.getElementById("progressBar");
let strength = document.getElementById("strength");

iPassword.addEventListener("input", () => {
    let value = iPassword.value;
    checkStrength(value);
});

function checkLength(a) {
    return a.length >= 8;
}

function checkNumber(a) {
    return /[0-9]/.test(a);
}

function checkSpecial(a) {
    return /[^A-Za-z0-9]/.test(a);
}

function checkStrength(Z) {

    if (Z.length === 0) {
        strength.textContent = "Enter a password";
        progressBar.style.width = "0%";
        return;
    }

    let count = 0;

    if (checkLength(Z)) count++;
    if (checkNumber(Z)) count++;
    if (checkSpecial(Z)) count++;

    if (count === 0) {
        progressBar.style.width = "0%";
        strength.textContent = "Weak";
    } 
    else if (count === 1) {
        progressBar.style.width = "33.33%";
        strength.textContent = "Fair";
    } 
    else if (count === 2) {
        progressBar.style.width = "66.66%";
        strength.textContent = "Good";
    } 
    else {
        progressBar.style.width = "100%";
        strength.textContent = "Strong";
    }
}
