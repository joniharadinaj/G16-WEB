const categories = ["All", "Starters", "Mains", "Desserts", "Cocktails"];

const menuItems = [
  { name: "Tomato Bruschetta", category: "Starters", price: 6, image: "bruschetta", vegetarian: true, description: "Grilled bread, tomato, basil, olive oil." },
  { name: "Green Pea Soup", category: "Starters", price: 5, image: "pea-soup", vegetarian: true, description: "Sweet peas, cream, a crisp breadstick." },
  { name: "Charcuterie Board", category: "Starters", price: 14, image: "charcuterie", vegetarian: false, description: "Cured meat, soft cheese, olives, bread." },
  { name: "Steak Frites", category: "Mains", price: 22, image: "steak-frites", vegetarian: false, description: "Grilled flank steak, hand-cut fries, herb butter." },
  { name: "Glazed Salmon", category: "Mains", price: 19, image: "salmon", vegetarian: false, description: "Honey and soy glaze, warm greens, lime." },
  { name: "Roast Lamb", category: "Mains", price: 24, image: "roast-lamb", vegetarian: false, description: "Pink lamb, crisp potato, wilted greens." },
  { name: "Prawn Spaghetti", category: "Mains", price: 16, image: "prawn-spaghetti", vegetarian: false, description: "Prawns, garlic, cherry tomato, parsley." },
  { name: "Mushroom Risotto", category: "Mains", price: 14, image: "risotto", vegetarian: true, description: "Slow-cooked rice, mushrooms, aged cheese." },
  { name: "Maison Burger", category: "Mains", price: 13, image: "burger", vegetarian: false, description: "Two beef patties, cheddar, pickles, house sauce." },
  { name: "Raspberry Cake", category: "Desserts", price: 7, image: "raspberry-cake", vegetarian: true, description: "Vanilla sponge, white chocolate cream, raspberries." },
  { name: "Warm Brownie", category: "Desserts", price: 6, image: "brownie", vegetarian: true, description: "Dark chocolate, vanilla ice cream, hot sauce." },
  { name: "Strawberry Panna Cotta", category: "Desserts", price: 6, image: "panna-cotta", vegetarian: false, description: "Set cream with fresh strawberries." },
  { name: "Negroni", category: "Cocktails", price: 8, image: "negroni", vegetarian: true, description: "Gin, Campari, sweet vermouth, orange." },
  { name: "Old Fashioned", category: "Cocktails", price: 9, image: "old-fashioned", vegetarian: true, description: "Bourbon, bitters, sugar, flamed orange peel." },
  { name: "Blackberry Bramble", category: "Cocktails", price: 8, image: "bramble", vegetarian: true, description: "Gin, lemon, blackberry, crushed ice." },
  { name: "Dry Martini", category: "Cocktails", price: 9, image: "martini", vegetarian: true, description: "Gin, dry vermouth, one olive." },
  { name: "Maison Spritz", category: "Cocktails", price: 7, image: "spritz", vegetarian: true, description: "Aperitivo, sparkling wine, soda, orange." },
  { name: "Mojito", category: "Cocktails", price: 7, image: "mojito", vegetarian: true, description: "White rum, mint, lime, soda." },
];

// The link "menu.html#cocktails" opens the page with that category.
const categoryFromUrl = categories.find((category) => `#${category.toLowerCase()}` === location.hash);

let activeCategory = categoryFromUrl || "All";
let searchText = "";
let selectedNames = [];

const filters = document.querySelector(".categories");
const searchInput = document.querySelector("#search");
const grid = document.querySelector("#menu-grid");
const resultCount = document.querySelector("#result-count");
const selection = document.querySelector("#selection");

function getVisibleItems() {
  return menuItems.filter((item) => {
    const matchesCategory = activeCategory === "All" || item.category === activeCategory;
    const matchesSearch = `${item.name} ${item.description}`.toLowerCase().includes(searchText);
    return matchesCategory && matchesSearch;
  });
}

function createCard(item) {
  const isSelected = selectedNames.includes(item.name);
  const showVegetarian = item.vegetarian && item.category !== "Cocktails";

  return `
    <article class="menu-card">
      <img src="images/menu/${item.image}.webp" alt="${item.name}" width="800" height="600" loading="lazy">
      <div class="menu-card-title"><h3>${item.name}</h3><span>€${item.price}</span></div>
      <p>${item.description}${showVegetarian ? ' <span class="vegetarian">Vegetarian</span>' : ""}</p>
      <button class="select-btn small-btn" type="button" data-name="${item.name}" aria-pressed="${isSelected}"
        aria-label="Select ${item.name}">${isSelected ? "Selected" : "Select"}</button>
    </article>`;
}

function countItems(category) {
  return category === "All" ? menuItems.length : menuItems.filter((item) => item.category === category).length;
}

function renderFilters() {
  filters.innerHTML = categories
    .map((category) => `
      <button type="button" data-category="${category}" aria-pressed="${category === activeCategory}">
        <span>${category}</span><sup>${countItems(category)}</sup>
      </button>`)
    .join("");
}

function renderMenu() {
  const items = getVisibleItems();
  grid.innerHTML = items.map(createCard).join("");
  resultCount.textContent = items.length
    ? `${items.length} ${items.length === 1 ? "item" : "items"}`
    : "Nothing matches your search. Try another word or category.";
}

function renderSelection() {
  const selectedItems = menuItems.filter((item) => selectedNames.includes(item.name));
  const total = selectedItems.reduce((sum, item) => sum + item.price, 0);

  selection.hidden = selectedItems.length === 0;
  document.querySelector("#selection-total").textContent = `${selectedItems.length} selected, €${total}`;
  document.querySelector("#selection-names").textContent = selectedItems.map((item) => item.name).join(", ");
}

function toggleItem(button) {
  const { name } = button.dataset;
  const isSelected = !selectedNames.includes(name);

  selectedNames = isSelected
    ? [...selectedNames, name]
    : selectedNames.filter((selectedName) => selectedName !== name);

  button.setAttribute("aria-pressed", isSelected);
  button.textContent = isSelected ? "Selected" : "Select";
  renderSelection();
}

filters.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  activeCategory = button.dataset.category;
  filters.querySelectorAll("button").forEach((item) => {
    item.setAttribute("aria-pressed", item === button);
  });
  renderMenu();
});

searchInput.addEventListener("input", () => {
  searchText = searchInput.value.trim().toLowerCase();
  renderMenu();
});

grid.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (button) toggleItem(button);
});

document.querySelector("#clear-selection").addEventListener("click", () => {
  selectedNames = [];
  renderSelection();
  renderMenu();
  searchInput.focus();
});

renderFilters();
renderMenu();
