const mainNav = document.querySelector("nav");
const hamburgerButton = document.querySelector("#hamburger-menu");

if (hamburgerButton && mainNav) {
  hamburgerButton.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    hamburgerButton.classList.toggle("open", isOpen);
    hamburgerButton.setAttribute("aria-expanded", String(isOpen));
  });
}