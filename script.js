/***********************
 * MA'LUMOTLAR
 ***********************/
let products = JSON.parse(localStorage.getItem("products")) || [
  {
    name: "iPhone 15",
    price: 12000000,
    category: "Telefonlar",
    image: "https://via.placeholder.com/300",
    description: "Yangi avlod smartfon"
  },
  {
    name: "Olma",
    price: 15000,
    category: "Mevalar",
    image: "https://via.placeholder.com/300",
    description: "Shirin va yangi olma"
  },
  {
    name: "Naushnik",
    price: 350000,
    category: "Aksessuarlar",
    image: "https://via.placeholder.com/300",
    description: "Sifatli ovoz"
  }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
let currentCategory = "Hammasi";

/***********************
 * MAHSULOTLARNI CHIZISH
 ***********************/
function renderProducts(category = "Hammasi", search = "") {
  const shop = document.getElementById("shop");
  if (!shop) return;

  products = JSON.parse(localStorage.getItem("products")) || products;
  shop.innerHTML = "";

  const filtered = products.filter(p => {
    const byCategory = category === "Hammasi" || p.category === category;
    const bySearch = p.name.toLowerCase().includes(search.toLowerCase());
    return byCategory && bySearch;
  });

  if (filtered.length === 0) {
    shop.innerHTML =
      "<p style='text-align:center;color:#999;font-size:18px'>Mahsulot topilmadi 😔</p>";
    return;
  }

  filtered.forEach((p, i) => {
    const fav = favorites.some(f => f.name === p.name);

    shop.innerHTML += `
      <div class="product">
        <div class="favorite ${fav ? "active" : ""}"
             onclick="toggleFavorite(${i})">${fav ? "❤️" : "♡"}</div>

        <img src="${p.image}" alt="${p.name}">
        <div class="product-info">
          <h3>${p.name}</h3>
          <p class="price">${Number(p.price).toLocaleString()} so‘m</p>
          <p class="desc">${p.description || ""}</p>

          <div class="quantity">
            <button onclick="changeQty(${i}, -1)">−</button>
            <span id="qty-${i}">1</span>
            <button onclick="changeQty(${i}, 1)">+</button>
          </div>

          <button onclick="addToCart(${i})">
            🛒 Savatchaga qo‘shish
          </button>
        </div>
      </div>
    `;
  });
}

/***********************
 * KATEGORIYA
 ***********************/
function filterCategory(category) {
  currentCategory = category;

  document.querySelectorAll(".categories button").forEach(btn =>
    btn.classList.remove("active")
  );

  event.currentTarget.classList.add("active");

  renderProducts(
    category,
    document.getElementById("search")?.value || ""
  );
}

/***********************
 * QIDIRUV
 ***********************/
function searchProducts() {
  const q = document.getElementById("search").value;
  renderProducts(currentCategory, q);
}

/***********************
 * MIQDOR
 ***********************/
function changeQty(index, amount) {
  const el = document.getElementById(`qty-${index}`);
  let qty = Number(el.innerText);
  qty += amount;
  if (qty < 1) qty = 1;
  el.innerText = qty;
}

/***********************
 * SAVATCHA
 ***********************/
function addToCart(index) {
  products = JSON.parse(localStorage.getItem("products")) || products;

  const qty = Number(document.getElementById(`qty-${index}`).innerText);
  const product = products[index];

  const exist = cart.find(i => i.name === product.name);

  if (exist) {
    exist.qty += qty;
  } else {
    cart.push({ ...product, qty });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  alert("🛒 Savatchaga qo‘shildi!");
}

function updateCartCount() {
  cart = JSON.parse(localStorage.getItem("cart")) || [];
  const total = cart.reduce((s, i) => s + i.qty, 0);

  document.querySelectorAll("a[href='cart.html']").forEach(link => {
    link.innerHTML = `Savatcha (${total})`;
  });
}

/***********************
 * SEVIMLILAR
 ***********************/
function toggleFavorite(index) {
  products = JSON.parse(localStorage.getItem("products")) || products;
  const product = products[index];

  const idx = favorites.findIndex(f => f.name === product.name);

  if (idx > -1) {
    favorites.splice(idx, 1);
  } else {
    favorites.push(product);
  }

  localStorage.setItem("favorites", JSON.stringify(favorites));
  updateFavoritesCount();
  renderProducts(currentCategory);
}

function updateFavoritesCount() {
  favorites = JSON.parse(localStorage.getItem("favorites")) || [];
  document.querySelectorAll("a[href='favorites.html']").forEach(link => {
    link.innerHTML = `Sevimlilar (${favorites.length}) ❤️`;
  });
}

/***********************
 * YUKLANGANDA
 ***********************/
document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  updateCartCount();
  updateFavoritesCount();
});
