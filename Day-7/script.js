let tabButtons = document.querySelectorAll(".tab-btn");
let tabContents = document.querySelectorAll(".tab-content");

function resetTabs() {
    tabButtons.forEach((btn) => {
        btn.classList.remove("active");
    });
}

function showTab(tabName) {
    resetTabs();
    tabContents.forEach((content) => {
        content.classList.remove("active");
    });
    let selectedBtn = document.querySelector(
        `[data-tab="${tabName}"]`
    );
    selectedBtn.classList.add("active");
    let selectedContent = document.getElementById(tabName);
    selectedContent.classList.add("active");
}

tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        let tabName = btn.dataset.tab;
        showTab(tabName);
    });
});
