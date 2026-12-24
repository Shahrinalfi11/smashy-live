
const yearElement = document.getElementById("year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });
}

const addButtons = document.querySelectorAll(".add-button");
const orderMessage = document.getElementById("order-message");
const selectedItems = [];

addButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const itemName = button.dataset.item;
    selectedItems.push(itemName);

    if (orderMessage) {
      orderMessage.textContent =
        `Added ${itemName}! Your demo order has ${selectedItems.length} item(s): ${selectedItems.join(", ")}.`;
    }

    button.innerHTML = 'Added <span>✓</span>';
    button.classList.add("added");
    window.setTimeout(() => {
      button.innerHTML = 'Add to order <span>+</span>';
      button.classList.remove("added");
    }, 1100);
  });
});
