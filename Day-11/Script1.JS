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