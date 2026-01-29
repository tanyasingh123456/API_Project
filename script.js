const API_URL = 'https://fakestoreapi.com/products/';
let products = [];

let currentPage = 1;
let itemsPerPage = 4;

function debounce(func, delay) {
  let timer;
  return function () {
    clearTimeout(timer);
    timer = setTimeout(() => {
      func();
    }, delay);
  };
}

async function fetchProducts() {
  try {
    const response = await fetch(API_URL);
    products = await response.json();
    displayProducts();
  } catch (error) {
    console.error(error);
  }
}

function displayProducts() {
  const container = document.getElementById("container");
  const selection = document.getElementById("users").value;
  const sortValue = document.getElementById("sort").value;
  const searchValue = document.getElementById("searchInput").value.toLowerCase();

  container.innerHTML = "";

  let filteredProducts = products.filter(item => {
    const categoryMatch =
      selection === "All" || item.category === selection;

    const searchMatch =
      item.category.toLowerCase().includes(searchValue) ||
      item.title.toLowerCase().includes(searchValue);
    return categoryMatch && searchMatch;
  });

  if (sortValue === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortValue === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  let startIndex = (currentPage - 1) * itemsPerPage;
  let endIndex = startIndex + itemsPerPage;
  let paginatedProducts = filteredProducts.slice(startIndex, endIndex);

  paginatedProducts.forEach(item => {
    const p = document.createElement("p");
    p.innerHTML = `
      <strong>${item.title}</strong><br>
      <img src="${item.image}" width="120"><br>
      <p>${item.description}</p>
      <strong>Price:</strong> $${item.price}<br>
      ${item.category}<br>
      ⭐ ${item.rating.rate} (${item.rating.count})
      <hr>
    `;
    container.appendChild(p);
  });

  document.getElementById("prev").disabled = currentPage === 1;
  document.getElementById("next").disabled =
    endIndex >= filteredProducts.length;
}

// Pagination buttons
document.getElementById("prev").addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage--;
    displayProducts();
  }
});

document.getElementById("next").addEventListener("click", () => {
  currentPage++;
  displayProducts();
});

// ✅ DEBOUNCED SEARCH HANDLER
const debouncedSearch = debounce(() => {
  currentPage = 1;
  displayProducts();
}, 1000);

document
  .getElementById("searchInput")
  .addEventListener("input", debouncedSearch);
fetchProducts();



