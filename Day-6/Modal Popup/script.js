let openBtn = document.getElementById("openBtn");
let closeBtn = document.getElementById("closeBtn");
let overlay = document.querySelector(".overlay");

openBtn.addEventListener("click",openModal);
closeBtn.addEventListener("click",closeModal);

function openModal(){
    overlay.style.display = "flex";
}
function closeModal(){
    overlay.style.display = "none";
}   