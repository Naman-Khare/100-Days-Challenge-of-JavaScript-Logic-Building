let questions = document.querySelectorAll(".question");
let faqItems = document.querySelectorAll(".faq-item");

function toggleAccordion(selectedItem) {
    faqItems.forEach((item) => {
        if (item !== selectedItem) {
            item.classList.remove("active");
        }
    });
    selectedItem.classList.toggle("active");
}

questions.forEach((button) => {
    button.addEventListener("click", () => {
        let parent = button.parentElement;
        toggleAccordion(parent);
    });
});
