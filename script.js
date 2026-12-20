const MENU_DATA = [
  {
    id: "pizza",
    name: "Pizza",
    emoji: "pizza.jpg",
    model: "models/pizza.glb",
    items: [
      { name: "Peperoni Pizza", price: "70 000 / 85 000 so‘m" },
      { name: "Margarita Pizza", price: "65 000 / 80 000 so‘m" },
      { name: "Qo‘ziqorinli Pizza", price: "65 000 / 80 000 so‘m" },
      { name: "Go‘shtli Pizza", price: "75 000 / 90 000 so‘m" },
      { name: "Sirli Pizza", price: "60 000 / 75 000 so‘m" },
      { name: "Qazili Pizza", price: "75 000 / 100 000 so‘m" },
      { name: "Assorti Pizza", price: "80 000 / 95 000 so‘m" }
    ]
  },
  {
    id: "lavash",
    name: "Lavash",
    emoji: "lavash.jpg",
    model: "models/lavash.glb",
    items: [
      { name: "Lavash", price: "Mol: 35 000 / Tovuq: 25 000 so‘m" },
      { name: "Big Lavash", price: "Mol: 40 000 / Tovuq: 30 000 so‘m" },
      { name: "Sirli Lavash", price: "Mol: 40 000 / Tovuq: 30 000 so‘m" },
      { name: "Big sirli Lavash", price: "Mol: 45 000 / Tovuq: 35 000 so‘m" },
      { name: "Achchiq Lavash", price: "Mol: 35 000 / Tovuq: 25 000 so‘m" },
      { name: "Tandir Lavash", price: "Mol: 35 000 / Tovuq: 25 000 so‘m" }
    ]
  },
  {
    id: "hotdog",
    name: "Hotdog",
    emoji: "hotdog.jpg",
    model: "models/hotdog.glb",
    items: [
      { name: "HotDog (Rizo)", price: "12 000 so‘m" },
      { name: "HotDog (Canada)", price: "15 000 so‘m" },
      { name: "DablHotDog (Rizo)", price: "14 000 so‘m" },
      { name: "DablHotDog (Canada)", price: "18 000 so‘m" },
      { name: "Xaggi HotDog", price: "28 000 so‘m" },
      { name: "HotDog Amerikano", price: "20 000 so‘m" },
      { name: "Go‘shtli HotDog", price: "25 000 so‘m" },
      { name: "Tost sirli (Canada)", price: "25 000 so‘m" },
      { name: "Tost sirli (Go‘shtli)", price: "30 000 so‘m" }
    ]
  },
  {
    id: "burger",
    name: "Burger",
    emoji: "burger.jpg",
    model: "burger.glb",
    items: [
      { name: "GamBurger", price: "28 000 so‘m" },
      { name: "DablBurger", price: "40 000 so‘m" },
      { name: "ChizBurger", price: "32 000 so‘m" },
      { name: "Dabl Chizburger", price: "42 000 so‘m" },
      { name: "ChikenBurger", price: "28 000 so‘m" },
      { name: "NonBurger", price: "Mol: 30 000 / Tovuq: 25 000 so‘m" },
      { name: "Big NonBurger", price: "Mol: 35 000 / Tovuq: 30 000 so‘m" },
      { name: "Danar", price: "28 000 so‘m" }
    ]
  },
  {
    id: "kfc",
    name: "KFC",
    emoji: "kfc.jpg",
    model: "models/kfc.glb",
    items: [
      { name: "KFC achchiq (1 por.)", price: "35 000 so‘m" },
      { name: "KFC achchiq (1 kg)", price: "98 000 so‘m" },
      { name: "KFC shirin (1 por.)", price: "35 000 so‘m" },
      { name: "KFC shirin (1 kg)", price: "98 000 so‘m" }
    ]
  },
  {
    id: "siz-uchun",
    name: "Siz uchun",
    emoji: "sizuchun.jpg",
    model: "models/fri.glb",
    items: [
      { name: "Fri", price: "15 000 so‘m" },
      { name: "Pishloq sous", price: "4 000 so‘m" },
      { name: "Chili sous", price: "4 000 so‘m" },
      { name: "Xalapeno", price: "4 000 so‘m" },
      { name: "Turk achchiq", price: "4 000 so‘m" },
      { name: "Chesnokli sous", price: "4 000 so‘m" },
      { name: "Burger bo‘lichka", price: "3 000 so‘m" },
      { name: "Xotdog bo‘lichka", price: "3 000 so‘m" }
    ]
  },
  {
    id: "ichimliklar",
    name: "Ichimliklar",
    emoji: "ichimliklar.jpg",
    model: "models/ichimlik.glb",
    items: [
      { name: "Qora choy 0,33L", price: "6 000 so‘m" },
      { name: "Qora choy 0,25L", price: "4 000 so‘m" },
      { name: "Ko‘k choy 0,33L", price: "6 000 so‘m" },
      { name: "Ko‘k choy 0,25L", price: "4 000 so‘m" },
      { name: "Sutli kofe 0,33L", price: "12 000 so‘m" },
      { name: "Sutli kofe 0,25L", price: "7 000 so‘m" },
      { name: "Qora kofe 0,33L", price: "9 000 so‘m" },
      { name: "Qora kofe 0,25L", price: "6 000 so‘m" },
      { name: "Malina choy", price: "10 000 so‘m" },
      { name: "Karak choy", price: "15 000 so‘m" },
      { name: "Imbir choy", price: "15 000 so‘m" },
      { name: "Lavanda choy", price: "15 000 so‘m" },
      { name: "Limon choy", price: "8 000 so‘m" },
      { name: "Quyultirilgan kofe 0,25L / 0,33L", price: "7 000 / 12 000 so‘m" }
    ]
  },
  {
    id: "kokteyl",
    name: "Kokteyl",
    emoji: "kokteyl.jpg",
    model: "models/kokteyl.glb",
    items: [
      { name: "Kuyov kokteyl", price: "25 000 so‘m" },
      { name: "Bananli kokteyl", price: "25 000 so‘m" }
    ]
  },
  {
    id: "moxito",
    name: "Moxito",
    emoji: "moxito.jpg",
    model: "models/moxito.glb",
    items: [
      { name: "Ice tea", price: "15 000 so‘m" },
      { name: "Moxito klassik", price: "25 000 so‘m" },
      { name: "Moxito qulupnay", price: "25 000 so‘m" },
      { name: "Moxito ocean", price: "25 000 so‘m" },
      { name: "Moxito malina", price: "25 000 so‘m" }
    ]
  },
  {
    id: "fresh",
    name: "Fresh",
    emoji: "fresh.jpg",
    model: "models/fresh.glb",
    items: [
      { name: "Assorti fresh", price: "30 000 so‘m" },
      { name: "Apelsin fresh", price: "35 000 so‘m" },
      { name: "Apelsin + olmali fresh", price: "35 000 so‘m" },
      { name: "Olmali fresh", price: "20 000 so‘m" },
      { name: "Sabzili fresh", price: "10 000 so‘m" },
      { name: "Olma + sabzili fresh", price: "15 000 so‘m" }
    ]
  }
];

const categoriesView = document.getElementById("categories-view");
const itemsView = document.getElementById("items-view");
const categoriesGrid = document.getElementById("categories-grid");
const itemsList = document.getElementById("items-list");
const activeCategoryTitle = document.getElementById("active-category-title");
const backBtn = document.getElementById("back-btn");

const arModal = document.getElementById("ar-modal");
const arItemTitle = document.getElementById("ar-item-title");
const arItemPrice = document.getElementById("ar-item-price");
const closeModalBtn = document.getElementById("close-modal-btn");
const foodViewer = document.getElementById("food-viewer");

function renderCategories() {
  categoriesGrid.innerHTML = "";
  MENU_DATA.forEach((cat) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "category-card";
    card.innerHTML = `
      <div class="category-emoji">${<img src='${cat.emoji}' alt='${cat.name}'>}</div>
      <div class="category-name">${cat.name}</div>
    `;
    card.addEventListener("click", () => openCategory(cat));
    categoriesGrid.appendChild(card);
  });
}

function openCategory(category) {
  activeCategoryTitle.textContent = `${category.emoji} ${category.name}`;
  itemsList.innerHTML = "";

  category.items.forEach((item) => {
    const row = document.createElement("div");
    row.className = "item-card";
    row.innerHTML = `
      <div class="item-info">
        <div class="item-name">${item.name}</div>
        <div class="item-price">${item.price}</div>
      </div>
      <button type="button" class="view-btn">Ko‘rish</button>
    `;
    row.querySelector(".view-btn").addEventListener("click", () => {
      openARModal(item, category);
    });
    itemsList.appendChild(row);
  });

  categoriesView.classList.remove("active");
  itemsView.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openARModal(item, category) {
  arItemTitle.textContent = item.name;
  arItemPrice.textContent = item.price;
  foodViewer.setAttribute("src", item.model || category.model);
  foodViewer.setAttribute("alt", `${item.name} 3D modeli`);
  arModal.classList.remove("hidden");
}

function closeARModal() {
  arModal.classList.add("hidden");
}

backBtn.addEventListener("click", () => {
  itemsView.classList.remove("active");
  categoriesView.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
});

closeModalBtn.addEventListener("click", closeARModal);

arModal.addEventListener("click", (e) => {
  if (e.target === arModal) {
    closeARModal();
  }
});

renderCategories();
