const hamburger = document.querySelector(".hamburger");
const nav = document.querySelector(".nav");
const body = document.body;

function toggleMenu() {
  hamburger.classList.toggle("active");
  nav.classList.toggle("active");
  body.classList.toggle("menu-open");
}

function closeMenu() {
  hamburger.classList.remove("active");
  nav.classList.remove("active");
  body.classList.remove("menu-open");
}

hamburger?.addEventListener("click", toggleMenu);

document.addEventListener("click", (e) => {
  if (
    nav.classList.contains("active") &&
    !nav.contains(e.target) &&
    !hamburger.contains(e.target)
  ) {
    closeMenu();
  }
});

document.querySelectorAll(".nav-list a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 768) {
    closeMenu();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("active")) {
    closeMenu();
  }
});
