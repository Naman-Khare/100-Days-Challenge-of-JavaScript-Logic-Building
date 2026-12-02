let products = [
    { id: 1, name: "Keyboard", price: 800 },
    { id: 2, name: "Mouse", price: 500 },
    { id: 3, name: "Headphones", price: 1500 },
    { id: 4, name: "Monitor", price: 8000 }
];

// DOM Elements
let productName = document.getElementById("productName");
let productPrice = document.getElementById("productPrice");

let addBtn = document.getElementById("addBtn");
let searchInput = document.getElementById("searchInput");

let allBtn = document.getElementById("allBtn");
let cheapBtn = document.getElementById("cheapBtn");
let expensiveBtn = document.getElementById("expensiveBtn");

let productList = document.getElementById("productList");
let totalItems = document.getElementById("totalItems");
let totalPrice = document.getElementById("totalPrice");

let removeFirstBtn = document.getElementById("removeFirstBtn");
let removeLastBtn = document.getElementById("removeLastBtn");
let clearBtn = document.getElementById("clearBtn");

let showFirstBtn = document.getElementById("showFirstBtn");
let showLastBtn = document.getElementById("showLastBtn");
let showCopyBtn = document.getElementById("showCopyBtn");
let sortBtn = document.getElementById("sortBtn");

let result = document.getElementById("result");

function renderProducts(list = products) {
    productList.innerHTML = "";

    list.forEach((product) => {
        let card = document.createElement("div");
        card.className = "product-card";

        let name = document.createElement("h3");
        name.textContent = product.name;

        let price = document.createElement("p");
        price.textContent = `Price: ₹${product.price}`;

        let updateBtn = document.createElement("button");
        updateBtn.textContent = "Update Price";
        updateBtn.addEventListener("click", () => {
            updateProduct(product.id);
        });

        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Remove";
        deleteBtn.addEventListener("click", () => {
            removeProduct(product.id);
        });

        card.append(name, price, updateBtn, deleteBtn);
        productList.appendChild(card);
    });

    calculateTotal();
}

function addProduct() {
    let name = productName.value.trim();
    let price = Number(productPrice.value);

    if (name === "" || productPrice.value.trim() === "" ||
        !Number.isFinite(price) || price <= 0) {
        alert("Please enter a valid product name and price.");
        return;
    }

    let newProduct = {
        id: Math.max(0, ...products.map(p => p.id)) + 1,
        name: name,
        price: price
    };

    products.push(newProduct);

    productName.value = "";
    productPrice.value = "";

    renderProducts();
}

function removeProduct(id) {
    products = products.filter((product) => {
        return product.id !== id;
    });

    renderProducts();
}

function searchProduct() {
    let searchValue = searchInput.value.toLowerCase();

    let filteredProducts = products.filter((product) => {
        return product.name.toLowerCase().includes(searchValue);
    });

    renderProducts(filteredProducts);
}

function filterProducts(category) {
    let filteredProducts;

    if (category === "all") {
        filteredProducts = products;
    }
    else if (category === "cheap") {
        filteredProducts = products.filter((product) => {
            return product.price < 1000;
        });
    }
    else if (category === "expensive") {
        filteredProducts = products.filter((product) => {
            return product.price >= 1000;
        });
    }

    renderProducts(filteredProducts);
}

function updateProduct(id) {
    let selectedProduct = products.find((product) => {
        return product.id === id;
    });

    if (!selectedProduct) {
        return;
    }

    let newPrice = prompt("Enter the new price:");

    if (newPrice === null || newPrice.trim() === "") {
        return;
    }

    let price = Number(newPrice);

    if (!Number.isFinite(price) || price <= 0) {
        alert("Please enter a valid price.");
        return;
    }

    selectedProduct.price = price;

    renderProducts();
}

function calculateTotal() {
    let total = 0;

    products.forEach((product) => {
        total += product.price;
    });

    totalItems.textContent = `Total Items: ${products.length}`;
    totalPrice.textContent = `Total: ₹${total}`;
}

function sortProducts() {
    products.sort((a, b) => {
        return a.price - b.price;
    });

    renderProducts();
}

function showCartCopy() {
    let cartCopy = products.slice(0, 2);

    result.textContent = cartCopy.length
        ? cartCopy.map(product => product.name).join(", ")
        : "No products available.";
}

function showFirstProduct() {
    let firstProduct = products[0];

    result.textContent = firstProduct
        ? firstProduct.name
        : "No products available.";
}

function showLastProduct() {
    let lastProduct = products[products.length - 1];

    result.textContent = lastProduct
        ? lastProduct.name
        : "No products available.";
}


function removeFirstProduct() {
    products.shift();
    renderProducts();
}

function removeLastProduct() {
    products.pop();
    renderProducts();
}

function clearCart() {
    products = [];
    renderProducts();
}

addBtn.addEventListener("click", addProduct);

searchInput.addEventListener("input", searchProduct);

allBtn.addEventListener("click", () => {
    searchInput.value = "";
    filterProducts("all");
});

cheapBtn.addEventListener("click", () => {
    searchInput.value = "";
    filterProducts("cheap");
});

expensiveBtn.addEventListener("click", () => {
    searchInput.value = "";
    filterProducts("expensive");
});

removeFirstBtn.addEventListener("click", removeFirstProduct);
removeLastBtn.addEventListener("click", removeLastProduct);
clearBtn.addEventListener("click", clearCart);

showFirstBtn.addEventListener("click", showFirstProduct);
showLastBtn.addEventListener("click", showLastProduct);
showCopyBtn.addEventListener("click", showCartCopy);
sortBtn.addEventListener("click", sortProducts);

renderProducts();