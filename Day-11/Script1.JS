// Topic = Strings

// task - 1
let username = "  Aman_Khare123  ";

analyzeUsername();
function analyzeUsername() {
    let cleanUsername = username.trim();
    console.log("Trimmed:", cleanUsername);
    console.log("Length:", cleanUsername.length);
    console.log("Lowercase:", cleanUsername.toLowerCase());
    console.log("Uppercase:", cleanUsername.toUpperCase());
    console.log("Contains Khare:", cleanUsername.includes("Khare"));
    console.log("Index of Aman:", cleanUsername.indexOf("Aman"));
    console.log("Split:", cleanUsername.split("_"));
    console.log("Replaced:", cleanUsername.replace("Aman", "Naman"));
}

// task - 2
let email = "  naman.khare@gmail.com  ";

analyzeEmail()
function analyzeEmail(){
    console.log(email.trim());
    console.log(email.includes("@"));
    console.log(email.split("n" , "e"));
    console.log(email.split("g" , "m"));
    console.log(email.toLowerCase());
    console.log(email.split("@"));
}

// task - 3
let sentence = "JavaScript is a powerful programming language";

analyzeSentence();
function analyzeSentence() {
    console.log("Length:", sentence.length);
    console.log("Uppercase:", sentence.toUpperCase());
    console.log("Contains powerful:", sentence.includes("powerful"));
    console.log("Index of programming:", sentence.indexOf("programming"));
    console.log("Replaced:", sentence.replace("powerful", "amazing"));
    console.log("Words:", sentence.split(" "));
    console.log("Extracted word:", sentence.slice(0, 10));
}


// task - 4
let text = "  hello javascript world  ";

modifyString();
function modifyString() {
    let newChar = text.trim();
    newChar = newChar.charAt(0).toUpperCase() + newChar.slice(1);
    newChar = newChar.replace("javascript", "JS");
    let words = newChar.split(" ");
    console.log("Original String:", text);
    console.log("Modified String:", newChar);
    console.log("Words Array:", words);
}