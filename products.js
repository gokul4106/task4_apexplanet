/* =========================================================
   TASK 4 — PRODUCT LISTING PAGE WITH FILTERING & SORTING
========================================================= */

const products = [
  { id: 1, name: "Wireless Mouse", category: "electronics", price: 22, rating: 4.3, img: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?q=80&w=400&auto=format&fit=crop" },
  { id: 2, name: "Mechanical Keyboard", category: "electronics", price: 68, rating: 4.7, img: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?q=80&w=400&auto=format&fit=crop" },
  { id: 3, name: "USB-C Hub", category: "electronics", price: 34, rating: 4.1, img: "https://images.unsplash.com/photo-1591290619762-c5bd08e8b0e8?q=80&w=400&auto=format&fit=crop" },
  { id: 4, name: "Laptop Stand", category: "accessories", price: 28, rating: 4.5, img: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=400&auto=format&fit=crop" },
  { id: 5, name: "Desk Lamp", category: "home", price: 40, rating: 4.0, img: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=400&auto=format&fit=crop" },
  { id: 6, name: "Canvas Backpack", category: "accessories", price: 55, rating: 4.6, img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=400&auto=format&fit=crop" },
  { id: 7, name: "Ceramic Mug Set", category: "home", price: 18, rating: 4.2, img: "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?q=80&w=400&auto=format&fit=crop" },
  { id: 8, name: "Bluetooth Speaker", category: "electronics", price: 45, rating: 4.4, img: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?q=80&w=400&auto=format&fit=crop" },
  { id: 9, name: "Desk Organizer", category: "home", price: 25, rating: 3.9, img: "https://images.unsplash.com/photo-1587145820266-a5951ee6f620?q=80&w=400&auto=format&fit=crop" },
];

const categoryFilter = document.getElementById("categoryFilter");
const priceFilter = document.getElementById("priceFilter");
const sortSelect = document.getElementById("sortSelect");
const productGrid = document.getElementById("productGrid");
const resultCount = document.getElementById("resultCount");

function applyFiltersAndSort() {
  const category = categoryFilter.value;
  const maxPrice = Number(priceFilter.value);
  const sortBy = sortSelect.value;

  // 1. FILTER
  let result = products.filter(function (product) {
    const matchesCategory = category === "all" || product.category === category;
    const matchesPrice = product.price <= maxPrice;
    return matchesCategory && matchesPrice;
  });

  // 2. SORT (on a copy, so we don't mutate the filtered array while sorting)
  if (sortBy === "rating-desc") {
    result = result.slice().sort((a, b) => b.rating - a.rating);
  } else if (sortBy === "price-asc") {
    result = result.slice().sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-desc") {
    result = result.slice().sort((a, b) => b.price - a.price);
  }

  render(result);
}

function render(items) {
  productGrid.innerHTML = "";
  resultCount.textContent = `${items.length} product${items.length !== 1 ? "s" : ""} found`;

  if (items.length === 0) {
    productGrid.innerHTML = '<p class="empty-state">No products match your filters. Try widening the price range.</p>';
    return;
  }

  items.forEach(function (product) {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${product.img}" alt="${product.name}" />
      <div class="product-body">
        <span class="product-category">${product.category}</span>
        <h3>${product.name}</h3>
        <div class="product-meta">
          <span class="product-price">$${product.price}</span>
          <span class="product-rating"><i class="fa-solid fa-star"></i> ${product.rating}</span>
        </div>
      </div>
    `;
    productGrid.appendChild(card);
  });
}

categoryFilter.addEventListener("change", applyFiltersAndSort);
priceFilter.addEventListener("change", applyFiltersAndSort);
sortSelect.addEventListener("change", applyFiltersAndSort);

applyFiltersAndSort(); // initial render on page load
