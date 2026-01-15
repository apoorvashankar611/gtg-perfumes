const accordionHeaders = document.querySelectorAll(".accordion-header");

accordionHeaders.forEach((header) => {
  header.addEventListener("click", () => {
    const accordionItem = header.parentElement;
    const isActive = accordionItem.classList.contains("active");
    const accordionIcon = header.querySelector(".accordion-icon");
    const accordionContent = accordionItem.querySelector(".accordion-content");

    accordionHeaders.forEach((otherHeader) => {
      const otherItem = otherHeader.parentElement;
      const otherIcon = otherHeader.querySelector(".accordion-icon");
      const otherContent = otherItem.querySelector(".accordion-content");

      if (otherItem !== accordionItem) {
        otherItem.classList.remove("active");
        otherIcon.textContent = "+";
        otherContent.style.display = "none";
      }
    });

    if (!isActive) {
      accordionItem.classList.add("active");
      accordionIcon.textContent = "−";
      accordionContent.style.display = "block";
    } else {
      accordionItem.classList.remove("active");
      accordionIcon.textContent = "+";
      accordionContent.style.display = "none";
    }
  });
});
