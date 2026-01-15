// ==========================================
// Hamburger Menu Toggle
// ==========================================
const hamburger = document.getElementById("hamburger");
const navWrapper = document.getElementById("navWrapper");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navWrapper.classList.toggle("active");
});

// Close menu when clicking outside
document.addEventListener("click", (e) => {
  if (!hamburger.contains(e.target) && !navWrapper.contains(e.target)) {
    hamburger.classList.remove("active");
    navWrapper.classList.remove("active");
  }
});

// Close menu when clicking on a navigation link
document.querySelectorAll(".nav-menu a").forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navWrapper.classList.remove("active");
  });
});

// ==========================================
// Image Gallery Functionality
// ==========================================
let currentImageIndex = 0;
const images = document.querySelectorAll(".main-image");
const dots = document.querySelectorAll(".dot");
const thumbnails = document.querySelectorAll(".thumbnail");

function showImage(index) {
  // Handle boundary conditions
  if (index >= images.length) {
    currentImageIndex = 0;
  } else if (index < 0) {
    currentImageIndex = images.length - 1;
  } else {
    currentImageIndex = index;
  }

  // Update main images
  images.forEach((img) => img.classList.remove("active"));
  images[currentImageIndex].classList.add("active");

  // Update dots
  dots.forEach((dot) => dot.classList.remove("active"));
  dots[currentImageIndex].classList.add("active");

  // Update thumbnails
  thumbnails.forEach((thumb) => thumb.classList.remove("active"));
  thumbnails[currentImageIndex].classList.add("active");
}

function changeImage(direction) {
  showImage(currentImageIndex + direction);
}

function goToImage(index) {
  showImage(index);
}

// Auto-play gallery (optional - uncomment to enable)
// setInterval(() => {
//     changeImage(1);
// }, 5000); // Change image every 5 seconds

// ==========================================
// Dynamic Add to Cart Link
// Creates 9 unique combinations based on selections
// ==========================================
const fragranceRadios = document.querySelectorAll('input[name="fragrance"]');
const purchaseRadios = document.querySelectorAll('input[name="purchase"]');
const addToCartBtn = document.getElementById("addToCartBtn");

function updateAddToCartLink() {
  const selectedFragrance = document.querySelector(
    'input[name="fragrance"]:checked'
  );
  const selectedPurchase = document.querySelector(
    'input[name="purchase"]:checked'
  );

  if (selectedFragrance && selectedPurchase) {
    const fragranceValue = selectedFragrance.value;
    const purchaseValue = selectedPurchase.value;

    // Generate the cart link based on selections
    // Format: #cart-{fragrance}-{purchase}
    addToCartBtn.href = `#cart-${fragranceValue}-${purchaseValue}`;

    // Log for demonstration (remove in production)
    console.log(
      `Cart Updated: Fragrance=${fragranceValue}, Purchase=${purchaseValue}`
    );
    console.log(`Cart Link: ${addToCartBtn.href}`);
  }
}

// Add event listeners to all fragrance radio buttons
fragranceRadios.forEach((radio) => {
  radio.addEventListener("change", updateAddToCartLink);
});

// Add event listeners to all purchase type radio buttons
purchaseRadios.forEach((radio) => {
  radio.addEventListener("change", updateAddToCartLink);
});

// Initialize on page load
document.addEventListener("DOMContentLoaded", () => {
  updateAddToCartLink();
});

// ==========================================
// Accordion Functionality
// ==========================================
function toggleAccordion(header) {
  const item = header.parentElement;
  const wasActive = item.classList.contains("active");

  // Close all accordion items
  document.querySelectorAll(".accordion-item").forEach((acc) => {
    acc.classList.remove("active");
    acc.querySelector(".accordion-icon").textContent = "+";
  });

  // Open clicked item if it wasn't already active
  if (!wasActive) {
    item.classList.add("active");
    header.querySelector(".accordion-icon").textContent = "−";
  }
}

// ==========================================
// Counter Animation (Percentage Section)
// Counts from 0 to target when scrolled into view
// ==========================================
let hasAnimated = false;

function animateCounters() {
  const statNumbers = document.querySelectorAll(".stat-number");

  statNumbers.forEach((stat) => {
    const target = parseInt(stat.getAttribute("data-target"));
    const duration = 2000; // 2 seconds
    const increment = target / (duration / 16); // 60fps
    let current = 0;

    const updateCounter = () => {
      current += increment;
      if (current < target) {
        stat.textContent = Math.floor(current) + "%";
        requestAnimationFrame(updateCounter);
      } else {
        stat.textContent = target + "%";
      }
    };

    updateCounter();
  });
}

// Intersection Observer for counter animation
const statsBar = document.querySelector(".stats-bar");

if (statsBar) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !hasAnimated) {
          hasAnimated = true;
          animateCounters();
        }
      });
    },
    {
      threshold: 0.5, // Trigger when 50% of the section is visible
    }
  );

  observer.observe(statsBar);
}

// ==========================================
// Smooth Scrolling for Anchor Links
// ==========================================
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const targetId = this.getAttribute("href");

    // Skip if it's just a hash (#)
    if (targetId === "#") return;

    const target = document.querySelector(targetId);
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// ==========================================
// Scroll to Top Button (Optional)
// ==========================================
// Uncomment this section if you want a scroll-to-top button

/*
// Create scroll to top button
const scrollTopBtn = document.createElement('button');
scrollTopBtn.innerHTML = '↑';
scrollTopBtn.className = 'scroll-top-btn';
scrollTopBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    background: var(--primary-green);
    color: white;
    border: none;
    border-radius: 50%;
    font-size: 1.5rem;
    cursor: pointer;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s;
    z-index: 999;
`;
document.body.appendChild(scrollTopBtn);

// Show/hide scroll to top button
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopBtn.style.opacity = '1';
        scrollTopBtn.style.visibility = 'visible';
    } else {
        scrollTopBtn.style.opacity = '0';
        scrollTopBtn.style.visibility = 'hidden';
    }
});

// Scroll to top on click
scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});
*/

// ==========================================
// Newsletter Form Handler (Optional)
// ==========================================
const newsletterForm = document.querySelector(".newsletter-form");

if (newsletterForm) {
  newsletterForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const emailInput = this.querySelector('input[type="email"]');
    const email = emailInput.value;

    // Here you would typically send the email to your backend
    console.log("Newsletter signup:", email);

    // Show success message
    alert("Thank you for subscribing to our newsletter!");

    // Clear the form
    emailInput.value = "";
  });
}

// ==========================================
// Lazy Loading Images (Performance Optimization)
// ==========================================
if ("IntersectionObserver" in window) {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src) {
          img.src = img.dataset.src;
          img.removeAttribute("data-src");
        }
        observer.unobserve(img);
      }
    });
  });

  // Observe all images with data-src attribute
  document.querySelectorAll("img[data-src]").forEach((img) => {
    imageObserver.observe(img);
  });
}

// ==========================================
// Add to Cart Button Click Handler (Optional)
// ==========================================
if (addToCartBtn) {
  addToCartBtn.addEventListener("click", function (e) {
    const href = this.getAttribute("href");

    // If the link is just a hash, show confirmation instead
    if (href.startsWith("#cart-")) {
      e.preventDefault();

      const selectedFragrance = document.querySelector(
        'input[name="fragrance"]:checked'
      );
      const selectedPurchase = document.querySelector(
        'input[name="purchase"]:checked'
      );

      const fragranceName = selectedFragrance
        ? selectedFragrance.nextElementSibling.querySelector(".fragrance-label")
            .textContent
        : "Unknown";
      const purchaseName = selectedPurchase
        ? selectedPurchase.nextElementSibling.querySelector("h3").textContent
        : "Unknown";

      // Show confirmation (replace with your actual cart logic)
      console.log("Adding to cart:", {
        fragrance: fragranceName,
        purchase: purchaseName,
        link: href,
      });

      // Optional: Show a toast notification
      showToast(`Added ${fragranceName} - ${purchaseName} to cart!`);
    }
  });
}

// ==========================================
// Toast Notification Function (Optional)
// ==========================================
function showToast(message, duration = 3000) {
  // Check if toast container exists, if not create it
  let toastContainer = document.querySelector(".toast-container");
  if (!toastContainer) {
    toastContainer = document.createElement("div");
    toastContainer.className = "toast-container";
    toastContainer.style.cssText = `
            position: fixed;
            bottom: 30px;
            left: 50%;
            transform: translateX(-50%);
            z-index: 9999;
        `;
    document.body.appendChild(toastContainer);
  }

  // Create toast element
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  toast.style.cssText = `
        background: var(--primary-green);
        color: white;
        padding: 1rem 2rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        margin-top: 10px;
        animation: slideUp 0.3s ease-out;
    `;

  toastContainer.appendChild(toast);

  // Remove toast after duration
  setTimeout(() => {
    toast.style.animation = "slideDown 0.3s ease-out";
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, duration);
}

// Add CSS animations for toast (append to head)
if (!document.getElementById("toast-animations")) {
  const style = document.createElement("style");
  style.id = "toast-animations";
  style.textContent = `
        @keyframes slideUp {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        @keyframes slideDown {
            from {
                opacity: 1;
                transform: translateY(0);
            }
            to {
                opacity: 0;
                transform: translateY(20px);
            }
        }
    `;
  document.head.appendChild(style);
}

// ==========================================
// Keyboard Navigation Support
// ==========================================
document.addEventListener("keydown", (e) => {
  // Gallery navigation with arrow keys
  if (e.key === "ArrowLeft") {
    changeImage(-1);
  } else if (e.key === "ArrowRight") {
    changeImage(1);
  }

  // Close mobile menu with Escape key
  if (e.key === "Escape") {
    hamburger.classList.remove("active");
    navWrapper.classList.remove("active");
  }
});

// ==========================================
// Console Log Art (Optional - Fun branding)
// ==========================================
console.log(
  "%c GTG Perfumes ",
  "background: #0a4d3c; color: white; font-size: 20px; padding: 10px; border-radius: 5px;"
);
console.log(
  "%c Built with ❤️ by Your Development Team ",
  "background: #073829; color: white; font-size: 12px; padding: 5px;"
);
console.log(
  "%c Website Features: ",
  "font-weight: bold; font-size: 14px; margin-top: 10px;"
);
console.log("✓ Responsive Design");
console.log("✓ Interactive Gallery");
console.log("✓ Dynamic Cart System (9 variations)");
console.log("✓ Animated Statistics");
console.log("✓ Smooth Scrolling");
console.log("✓ Accordion Menu");

// ==========================================
// Performance Monitoring (Optional)
// ==========================================
if (window.performance) {
  window.addEventListener("load", () => {
    setTimeout(() => {
      const perfData = window.performance.timing;
      const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
      console.log(
        "%c Page Load Time: " + pageLoadTime + "ms",
        "color: #0a4d3c; font-weight: bold;"
      );
    }, 0);
  });
}

// ==========================================
// Debug Mode (Optional - Remove in production)
// ==========================================
const DEBUG_MODE = false; // Set to false in production

if (DEBUG_MODE) {
  console.log("=== DEBUG MODE ENABLED ===");

  // Log all radio button changes
  document.querySelectorAll('input[type="radio"]').forEach((radio) => {
    radio.addEventListener("change", (e) => {
      console.log("Radio changed:", {
        name: e.target.name,
        value: e.target.value,
      });
    });
  });

  // Log all button clicks
  document
    .querySelectorAll("button, a.btn, .add-to-cart-btn")
    .forEach((btn) => {
      btn.addEventListener("click", (e) => {
        console.log("Button clicked:", e.target.textContent.trim());
      });
    });
}
