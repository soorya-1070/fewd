// ==========================
// RECIPE DATA
// ==========================
const recipes = [
  { id: 1, title: "Spaghetti Carbonara", time: 25, difficulty: "easy", description: "Classic Italian pasta with eggs and cheese.", category: "pasta" },
  { id: 2, title: "Chicken Curry", time: 60, difficulty: "medium", description: "Spicy and flavorful Indian curry.", category: "curry" },
  { id: 3, title: "Beef Wellington", time: 120, difficulty: "hard", description: "Tender beef wrapped in pastry.", category: "meat" },
  { id: 4, title: "Greek Salad", time: 15, difficulty: "easy", description: "Fresh salad with feta and olives.", category: "salad" },
  { id: 5, title: "Ramen", time: 90, difficulty: "hard", description: "Japanese noodle soup with rich broth.", category: "soup" },
  { id: 6, title: "Pancakes", time: 20, difficulty: "easy", description: "Fluffy breakfast pancakes.", category: "breakfast" },
  { id: 7, title: "Butter Chicken", time: 70, difficulty: "medium", description: "Creamy tomato-based chicken curry.", category: "curry" },
  { id: 8, title: "Chocolate Soufflé", time: 80, difficulty: "hard", description: "Light and airy chocolate dessert.", category: "dessert" }
];


// ==========================
// STATE MANAGEMENT
// ==========================
let currentFilter = "all";
let currentSort = "none";


// ==========================
// DOM REFERENCES
// ==========================
const recipeContainer = document.querySelector("#recipe-container");
const filterButtons = document.querySelectorAll(".filter-btn");
const sortButtons = document.querySelectorAll(".sort-btn");


// ==========================
// CREATE RECIPE CARD
// ==========================
const createRecipeCard = (recipe) => {
  return `
    <div class="recipe-card" data-id="${recipe.id}">
      <h3>${recipe.title}</h3>

      <div class="recipe-meta">
        <span>⏱️ ${recipe.time} min</span>
        <span class="difficulty ${recipe.difficulty}">
          ${recipe.difficulty}
        </span>
      </div>

      <p>${recipe.description}</p>
    </div>
  `;
};


// ==========================
// RENDER RECIPES
// ==========================
const renderRecipes = (recipesArray) => {
  const cardsHTML = recipesArray
    .map(recipe => createRecipeCard(recipe))
    .join("");

  recipeContainer.innerHTML = cardsHTML;
};


// ==========================
// FILTER FUNCTIONS (PURE)
// ==========================

// Filter by difficulty
const filterByDifficulty = (recipes, difficulty) => {
  return recipes.filter(r => r.difficulty === difficulty);
};

// Filter by time
const filterByTime = (recipes, maxTime) => {
  return recipes.filter(r => r.time <= maxTime);
};

// Apply selected filter
const applyFilter = (recipes, filterType) => {
  switch (filterType) {

    case "easy":
      return filterByDifficulty(recipes, "easy");

    case "medium":
      return filterByDifficulty(recipes, "medium");

    case "hard":
      return filterByDifficulty(recipes, "hard");

    case "quick":
      return filterByTime(recipes, 30);

    case "all":
    default:
      return recipes;
  }
};


// ==========================
// SORT FUNCTIONS (PURE)
// ==========================

// Sort by name
const sortByName = (recipes) => {
  return [...recipes].sort((a, b) =>
    a.title.localeCompare(b.title)
  );
};

// Sort by time
const sortByTime = (recipes) => {
  return [...recipes].sort((a, b) =>
    a.time - b.time
  );
};

// Apply selected sort
const applySort = (recipes, sortType) => {
  switch (sortType) {

    case "name":
      return sortByName(recipes);

    case "time":
      return sortByTime(recipes);

    case "none":
    default:
      return recipes;
  }
};


// ==========================
// UPDATE DISPLAY
// ==========================
const updateDisplay = () => {

  let recipesToDisplay = recipes;

  // Apply filter
  recipesToDisplay =
    applyFilter(recipesToDisplay, currentFilter);

  // Apply sort
  recipesToDisplay =
    applySort(recipesToDisplay, currentSort);

  // Render
  renderRecipes(recipesToDisplay);

  console.log(
    `Displaying ${recipesToDisplay.length} recipes (Filter: ${currentFilter}, Sort: ${currentSort})`
  );
};


// ==========================
// UPDATE ACTIVE BUTTON UI
// ==========================
const updateActiveButtons = () => {

  filterButtons.forEach(btn => {
    btn.classList.toggle(
      "active",
      btn.dataset.filter === currentFilter
    );
  });

  sortButtons.forEach(btn => {
    btn.classList.toggle(
      "active",
      btn.dataset.sort === currentSort
    );
  });

};


// ==========================
// EVENT HANDLERS
// ==========================
const handleFilterClick = (e) => {

  currentFilter = e.target.dataset.filter;

  updateActiveButtons();
  updateDisplay();
};

const handleSortClick = (e) => {

  currentSort = e.target.dataset.sort;

  updateActiveButtons();
  updateDisplay();
};


// ==========================
// SETUP EVENT LISTENERS
// ==========================
const setupEventListeners = () => {

  filterButtons.forEach(btn =>
    btn.addEventListener("click", handleFilterClick)
  );

  sortButtons.forEach(btn =>
    btn.addEventListener("click", handleSortClick)
  );

  console.log("Event listeners attached!");
};


// ==========================
// INITIALIZATION
// ==========================
setupEventListeners();
updateDisplay();
