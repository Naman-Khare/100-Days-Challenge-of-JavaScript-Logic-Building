let products = [
    { id: 1, name: "Keyboard", price: 800 },
    { id: 2, name: "Mouse", price: 500 },
    { id: 3, name: "Headphones", price: 1500 },
    { id: 4, name: "Monitor", price: 8000 }
];

let productName = document.getElementById("productName");
let productPrice = document.getElementById("productPrice");
let addBtn = document.getElementById("addBtn");
let searchInput = document.getElementById("searchInput");
let allBtn = document.getElementById("allBtn");
let cheapBtn = document.getElementById("cheapBtn");
let expensiveBtn= document.getElementById("expensiveBtn");

addBtn.addEventListener("click" , addProduct);
allBtn.addEventListener("click" , filterProducts("all"));
cheapBtn.addEventListener("click" , filterProducts("cheap"));
expensiveBtn.addEventListener("click" , filterProducts("expensive"));

function addProduct(){
    products.push({
        id: products.length + 1 ,
        name: productName.value ,
        price: productPrice.value 
    })
};
function filterProducts(a){
    if(a === "all"){
        let productNames = products.map((product) => {
            return product.name;
        });
        console.log(productNames);
    }
};

function renderProducts(){};
function removeProduct(_id){};
function searchProduct(){};
function updateProduct(id){};
function calculateTotal(){};
function sortProducts(){};
function showCartCopy(){};