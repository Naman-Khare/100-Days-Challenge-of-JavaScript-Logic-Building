// Reference Data
let product = {
    name: "Laptop",
    brand: "Acer",
    price: 65000,
    stock: 10,
    specifications: {
        ram: "16GB",
        storage: "512GB SSD"
    }
};

let originalProduct = document.getElementById("originalProduct");
let productInfo = document.getElementById("productInfo");
let updateBtn = document.getElementById("updateBtn");
let updatedProduct = document.getElementById("updatedProduct");

displayProduct();
function displayProduct(){
    let display = "";
    let name = product.name;
    let brand = product.brand;
    let price = product.price;
    let ram = product.specifications?.ram;
    let storage = product.specifications?.storage;
    display += `Name : ${name}` + "\n" + `Brand : ${brand}` + "\n" + `Price : ${price}` + "\n" + `Ram : ${ram}` + "\n" + `Storage : ${storage}` ; 
    originalProduct.textContent = display;
}

showProductInfo();
function showProductInfo() {
    let { name, price } = product;
    let keys = Object.keys(product);
    let values = Object.values(product);
    let ram = product.specifications?.ram;
    productInfo.textContent = `
        Extracted Name: ${name}
        Extracted Price: ${price}
        RAM: ${ram}
        Keys: ${keys.join(", ")}
        Values: ${values.map(value =>
            typeof value === "object" ? JSON.stringify(value) : value
        ).join(", ")}
    `;
}

function updateProduct(){
    let newPrd = {
        ...product,
        price : 60000,
        discount: "10%",
        stock:8,
    }
    let display = "";
    let name = newPrd.name;
    let brand = newPrd.brand;
    let price = newPrd.price;
    let ram = newPrd.specifications?.ram;
    let storage = newPrd.specifications?.storage;
    let discount = newPrd.discount;
    let stock = newPrd.stock;
    display += `Name : ${name}` + "\n" + `Brand : ${brand}` + "\n" + `Price : ${price}` + "\n" + `Ram : ${ram}` + "\n" + `Storage : ${storage}` + "\n" + `Discount : ${discount}` + "\n" + `Stock : ${stock}` ; 
    updatedProduct.textContent = display;
}

updateBtn.addEventListener("click",updateProduct);