// Product filtering
const filterButtons = document.querySelectorAll(".filter-btn");
const productCards = document.querySelectorAll(".product-card");

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    const category = button.dataset.category;

    productCards.forEach(card => {
      if (category === "all" || card.dataset.category === category) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});

// Search functionality
const searchBar = document.getElementById("searchBar");

searchBar.addEventListener("keyup", () => {
  const searchText = searchBar.value.toLowerCase();

  productCards.forEach(card => {
    const title = card.querySelector("h3").textContent.toLowerCase();
    if (title.includes(searchText)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});

// Modal functionality
const modal = document.getElementById("product-modal");
const closeBtn = document.querySelector(".close");

const viewButtons = document.querySelectorAll(".view-btn");
const modalImg = document.getElementById("modal-img");
const modalTitle = document.getElementById("modal-title");
const modalPrice = document.getElementById("modal-price");

viewButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const card = btn.closest(".product-card");
    modalImg.src = card.querySelector("img").src;
    modalTitle.textContent = card.querySelector("h3").textContent;
    modalPrice.textContent = card.querySelector("p").textContent;
    modal.style.display = "flex";
  });
});

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});

// Cart Functionality
let cartCount = 0;
const cartCountDisplay = document.getElementById("cartCount");
const cartButtons = document.querySelectorAll(".cart-btn");

cartButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    cartCount++;
    cartCountDisplay.textContent = cartCount;

    btn.textContent = "Added ✓";
    btn.style.backgroundColor = "#4CAF50";

    setTimeout(() => {
      btn.textContent = "Add to Cart";
      btn.style.backgroundColor = "#ff6f61";
    }, 1500);
  });
});
