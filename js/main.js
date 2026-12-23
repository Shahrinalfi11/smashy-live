// Smashy website interactions

// Show the current year in the footer.
const yearElement = document.getElementById("year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Open and close the mobile navigation menu.
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });
}

// A small demo order counter for the menu page.
// This is only a front-end demonstration; it does not send a real order.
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
