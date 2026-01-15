const statNumbers = document.querySelectorAll(".stat-number");
let hasAnimated = false;

function animateCount(element, target, duration = 2000) {
  const start = 0;
  const increment = target / (duration / 16);
  let current = start;

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = target;
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current);
    }
  }, 16);
}

function checkStatsVisibility() {
  if (hasAnimated) return;

  const statsSection = document.querySelector(".stats-section");
  if (!statsSection) return;

  const rect = statsSection.getBoundingClientRect();
  const windowHeight =
    window.innerHeight || document.documentElement.clientHeight;

  if (rect.top <= windowHeight * 0.75 && rect.bottom >= 0) {
    hasAnimated = true;

    statNumbers.forEach((statNumber) => {
      const target = parseInt(statNumber.getAttribute("data-target"));
      animateCount(statNumber, target);
    });
  }
}

window.addEventListener("scroll", checkStatsVisibility);
window.addEventListener("load", checkStatsVisibility);

checkStatsVisibility();
