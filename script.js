const MENU_DATA = [
  {
    id: "pizza",
    name: "Pizza",
    image: "pizza.jpg",
    model: "models/pizza.glb",
    items: [
      { name: "Peperoni Pizza", price: "70 000 / 85 000 so'm" },
      { name: "Margarita Pizza", price: "65 000 / 80 000 so'm" },
      { name: "Qo'ziqorinli Pizza", price: "65 000 / 80 000 so'm" },
      { name: "Go'shtli Pizza", price: "75 000 / 90 000 so'm" },
      { name: "Sirli Pizza", price: "60 000 / 75 000 so'm" },
      { name: "Qazili Pizza", price: "75 000 / 100 000 so'm" },
      { name: "Assorti Pizza", price: "80 000 / 95 000 so'm" }
    ]
  },
  {
    id: "lavash",
    name: "Lavash",
    image: "lavash.jpg",
    model: "models/lavash.glb",
    items: [
      { name: "Lavash", price: "Mol: 35 000 / Tovuq: 25 000 so'm" },
      { name: "Big Lavash", price: "Mol: 40 000 / Tovuq: 30 000 so'm" },
      { name: "Sirli Lavash", price: "Mol: 40 000 / Tovuq: 30 000 so'm" }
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

function escapeAttr(value) {
  return String(value).replace(/"/g, "&quot;");
}

function renderCategories() {
  if (!categoriesGrid) return;
  categoriesGrid.innerHTML = "";

  MENU_DATA.forEach((cat) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "category-card";

    const imgSrc = cat.image  cat.emoji  "";
    card.innerHTML = 
      <div class="category-emoji">
        <img src="${escapeAttr(imgSrc)}" alt="${escapeAttr(cat.name)}" loading="lazy">
      </div>
      <div class="category-name">${cat.name}</div>
    ;

    const img = card.querySelector("img");
    if (img) {
      img.addEventListener("error", () => {
        img.replaceWith(document.createTextNode(cat.name));
      });
    }

    card.addEventListener("click", () => openCategory(cat));
    categoriesGrid.appendChild(card);
  });
}

function openCategory(category) {
  if (!itemsList) return;

  if (activeCategoryTitle) {
    activeCategoryTitle.textContent = category.name;
  }
  itemsList.innerHTML = "";

  category.items.forEach((item) => {
    const row = document.createElement("div");
    row.className = "item-row";
    row.innerHTML = 
      <div class="item-info">
        <div class="item-name">${item.name}</div>
        <div class="item-price">${item.price}</div>
      </div>
      <button type="button" class="view-btn">Ko'rish</button>
    ;

    const viewBtn = row.querySelector(".view-btn");
    if (viewBtn) {
      viewBtn.addEventListener("click", () => openARModal(item, category));
    }

    itemsList.appendChild(row);
  });

  if (categoriesView) categoriesView.classList.remove("active");
  if (itemsView) itemsView.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openARModal(item, category) {
  if (arItemTitle) arItemTitle.textContent = item.name;
  if (arItemPrice) arItemPrice.textContent = item.price;

  const modelSrc = item.model  category.model  "";
  if (foodViewer && modelSrc) {
    foodViewer.setAttribute("src", modelSrc);
    foodViewer.setAttribute("alt", ${item.name} 3D modeli);
  }

  if (arModal) arModal.classList.remove("hidden");
}

function closeARModal() {
  if (arModal) arModal.classList.add("hidden");
}
if (backBtn) {
  backBtn.addEventListener("click", () => {
    if (itemsView) itemsView.classList.remove("active");
    if (categoriesView) categoriesView.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

if (closeModalBtn) {
  closeModalBtn.addEventListener("click", closeARModal);
}

if (arModal) {
  arModal.addEventListener("click", (e) => {
    if (e.target === arModal) {
      closeARModal();
    }
  });
}

renderCategories();
