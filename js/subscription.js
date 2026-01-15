const purchaseTypeRadios = document.querySelectorAll(
  'input[name="purchase-type"]'
);
const fragranceRadios = document.querySelectorAll('input[name="fragrance"]');
const fragranceDoubleRadios = document.querySelectorAll(
  'input[name="fragrance-double"]'
);
const addToCartBtn = document.getElementById("add-to-cart-btn");
const optionCards = document.querySelectorAll(".option-card");
const singleContent = document.getElementById("single-subscription-content");
const doubleContent = document.getElementById("double-subscription-content");

const cartUrls = {
  "single-original": "https://example.com/cart/single-original",
  "single-lily": "https://example.com/cart/single-lily",
  "single-rose": "https://example.com/cart/single-rose",
  "double-original": "https://example.com/cart/double-original",
  "double-lily": "https://example.com/cart/double-lily",
  "double-rose": "https://example.com/cart/double-rose",
};

function getSelectedPurchaseType() {
  return (
    document.querySelector('input[name="purchase-type"]:checked')?.value ||
    "single"
  );
}

function getSelectedFragrance() {
  const purchaseType = getSelectedPurchaseType();
  if (purchaseType === "single") {
    return (
      document.querySelector('input[name="fragrance"]:checked')?.value ||
      "original"
    );
  } else {
    return (
      document.querySelector('input[name="fragrance-double"]:checked')?.value ||
      "original"
    );
  }
}

function updateCartLink() {
  const purchaseType = getSelectedPurchaseType();
  const fragrance = getSelectedFragrance();
  const cartKey = `${purchaseType}-${fragrance}`;
  const cartUrl = cartUrls[cartKey] || "#";
  addToCartBtn.href = cartUrl;
}

function updateSubscriptionDisplay() {
  const purchaseType = getSelectedPurchaseType();

  optionCards.forEach((card) => {
    const radio = card.querySelector('input[name="purchase-type"]');
    if (radio && radio.value === purchaseType) {
      card.classList.add("active");
    } else {
      card.classList.remove("active");
    }
  });

  if (purchaseType === "single") {
    singleContent.style.display = "block";
    doubleContent.style.display = "none";
  } else {
    singleContent.style.display = "none";
    doubleContent.style.display = "block";
  }

  updateCartLink();
}

purchaseTypeRadios.forEach((radio) => {
  radio.addEventListener("change", updateSubscriptionDisplay);
});

fragranceRadios.forEach((radio) => {
  radio.addEventListener("change", updateCartLink);
});

fragranceDoubleRadios.forEach((radio) => {
  radio.addEventListener("change", updateCartLink);
});

updateSubscriptionDisplay();
