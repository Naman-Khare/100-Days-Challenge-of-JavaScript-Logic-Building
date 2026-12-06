const price = document.getElementById("price");
const quantity = document.getElementById("quantity");
const discount = document.getElementById("discount");
const calculateBtn = document.getElementById("calculateBtn");
const subtotal = document.getElementById("subtotal");
const discountAmount = document.getElementById("discountAmount");
const finalAmount = document.getElementById("finalAmount");
const error = document.getElementById("error");
const message = document.getElementById("message");

calculateBtn.addEventListener("click", calculateBill);
function calculateBill() {
    let priceValue = Number(price.value);
    let quantityValue = Number(quantity.value);
    let discountValue = Number(discount.value);
    if (
        price.value === "" ||
        quantity.value === "" ||
        discount.value === ""
    ) {
        error.textContent = "Please fill in all fields.";
        return;
    }
    if (priceValue <= 0) {
        error.textContent = "Price must be greater than zero.";
        return;
    }
    if (!Number.isInteger(quantityValue) || quantityValue <= 0) {
        error.textContent = "Enter a valid positive quantity.";
        return;
    }
    if (discountValue < 0 || discountValue > 100) {
        error.textContent = "Discount must be between 0 and 100.";
        return;
    }
    let subtotalValue = priceValue * quantityValue;
    let discountValueAmount =
        (subtotalValue * discountValue) / 100;
    let finalAmountValue =
        subtotalValue - discountValueAmount;
    subtotal.textContent = subtotalValue.toFixed(2);
    discountAmount.textContent =
        discountValueAmount.toFixed(2);
    finalAmount.textContent =
        finalAmountValue.toFixed(2);
    error.textContent = "";
    message.textContent =
        `Congratulations! You saved ₹${discountValueAmount.toFixed(2)}.`;
}
