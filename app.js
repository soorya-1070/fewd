const RecipeApp = (() => {
  'use strict';

  // ============================================
  // DATA
  // ============================================
  const recipes = [
    {
      id: 1,
      title: "Spaghetti Carbonara",
      time: 25,
      difficulty: "easy",
      description: "Classic Italian pasta with eggs and cheese.",
      category: "pasta",
      ingredients: ["spaghetti", "eggs", "cheese", "pepper"],
      steps: ["Boil pasta", "Mix eggs & cheese", "Combine"]
    },
    {
      id: 2,
      title: "Chicken Curry",
      time: 60,
      difficulty: "medium",
      description: "Spicy Indian curry.",
      category: "curry",
      ingredients: ["chicken", "onion", "tomato", "spices"],
      steps: ["Cook onion", "Add chicken", "Simmer"]
    },
    {
      id: 3,
      title: "Beef Wellington",
      time: 120,
      difficulty: "hard",
      description: "Beef wrapped in pastry.",
      category: "meat",
      ingredients: ["beef", "mushroom", "pastry"],
      steps: ["Sear beef", "Wrap", "Bake"]
    },
    {
      id: 4,
      title: "Greek Salad",
      time: 15,
      difficulty: "easy",
      description: "Fresh healthy salad.",
      category: "salad",
      ingredients: ["tomato", "cucumber", "feta"],
      steps: ["Chop", "Mix", "Serve"]
    }
  ];

  // ============================================
  // STATE
  // ============================================
  let currentFilter = 'all';
  let currentSort = 'none';
  let searchQuery = '';
  let favorites =
    JSON.parse(localStorage.getItem('recipeFavorites')) || [];
  let debounceTimer;

  // ============================================
  // DOM
  // ============================================
  const recipeContainer =
    document.querySelector('#recipe-container');

  const filterButtons =
    document.querySelectorAll('.filter-btn');

  const sortButtons =
    document.querySelectorAll('.sort-btn');

  const searchInput =
    document.querySelector('#search-input');

  const clearSearchBtn =
    document.querySelector('#clear-search');

  const recipeCountDisplay =
    document.querySelector('#recipe-count');

  // ============================================
  // FILTER FUNCTIONS
  // ============================================
  const filterByDifficulty = (recipes, level) =>
    recipes.filter(r => r.difficulty === level);

  const filterByTime = (recipes, maxTime) =>
    recipes.filter(r => r.time <= maxTime);

  const filterFavorites = recipes =>
    recipes.filter(r => favorites.includes(r.id));

  const filterBySearch = (recipes, query) => {
    if (!query.trim()) return recipes;

    const q = query.toLowerCase();

    return recipes.filter(recipe => {
      const titleMatch =
        recipe.title.toLowerCase().includes(q);

      const ingredientMatch =
        recipe.ingredients.some(ing =>
          ing.toLowerCase().includes(q)
        );

      const descMatch =
        recipe.description.toLowerCase().includes(q);

      return titleMatch || ingredientMatch || descMatch;
    });
  };

  const applyFilter = (recipes, type) => {
    switch (type) {
      case 'easy':
      case 'medium':
      case 'hard':
        return filterByDifficulty(recipes, type);

      case 'quick':
        return filterByTime(recipes, 30);

      case 'favorites':
        return filterFavorites(recipes);

      default:
        return recipes;
    }
  };

  // ============================================
  // SORT FUNCTIONS
  // ============================================
  const applySort = (recipes, type) => {
    const sorted = [...recipes];

    if (type === 'name') {
      sorted.sort((a, b) =>
        a.title.localeCompare(b.title)
      );
    }

    if (type === 'time') {
      sorted.sort((a, b) => a.time - b.time);
    }

    return sorted;
  };

  // ============================================
  // RENDER
  // ============================================
  const createRecipeCard = recipe => {
    const isFav = favorites.includes(recipe.id);
    const heart = isFav ? '❤️' : '🤍';

    return `
      <div class="recipe-card">
        
        <button class="favorite-btn"
          data-recipe-id="${recipe.id}">
          ${heart}
        </button>

        <h3>${recipe.title}</h3>

        <div class="recipe-meta">
          ⏱️ ${recipe.time} min |
          ${recipe.difficulty}
        </div>

        <p>${recipe.description}</p>

        <button class="toggle-btn">
          View Steps
        </button>

        <ul class="steps hidden">
          ${recipe.steps
            .map(s => `<li>${s}</li>`)
            .join('')}
        </ul>

      </div>
    `;
  };

  const renderRecipes = list => {
    recipeContainer.innerHTML =
      list.map(createRecipeCard).join('');
  };

  // ============================================
  // UI HELPERS
  // ============================================
  const updateRecipeCounter = (showing, total) => {
    if (recipeCountDisplay) {
      recipeCountDisplay.textContent =
        `Showing ${showing} of ${total} recipes`;
    }
  };

  const updateDisplay = () => {
    let list = recipes;

    list = filterBySearch(list, searchQuery);
    list = applyFilter(list, currentFilter);
    list = applySort(list, currentSort);

    updateRecipeCounter(list.length, recipes.length);
    renderRecipes(list);
  };

  // ============================================
  // FAVORITES
  // ============================================
  const saveFavorites = () => {
    localStorage.setItem(
      'recipeFavorites',
      JSON.stringify(favorites)
    );
  };

  const toggleFavorite = id => {
    id = parseInt(id);

    if (favorites.includes(id)) {
      favorites = favorites.filter(f => f !== id);
    } else {
      favorites.push(id);
    }

    saveFavorites();
    updateDisplay();
  };

  // ============================================
  // EVENTS
  // ============================================
  const handleSearchInput = e => {
    const query = e.target.value;

    clearSearchBtn.style.display =
      query ? 'block' : 'none';

    clearTimeout(debounceTimer);

    debounceTimer = setTimeout(() => {
      searchQuery = query;
      updateDisplay();
    }, 300);
  };

  const handleClearSearch = () => {
    searchInput.value = '';
    searchQuery = '';
    clearSearchBtn.style.display = 'none';
    updateDisplay();
  };

  const handleFavoriteClick = e => {
    if (!e.target.classList.contains('favorite-btn'))
      return;

    toggleFavorite(
      e.target.dataset.recipeId
    );
  };

  const handleToggleClick = e => {
    if (!e.target.classList.contains('toggle-btn'))
      return;

    const steps =
      e.target.nextElementSibling;

    steps.classList.toggle('hidden');
  };

  const handleFilterClick = e => {
    currentFilter = e.target.dataset.filter;
    updateDisplay();
  };

  const handleSortClick = e => {
    currentSort = e.target.dataset.sort;
    updateDisplay();
  };

  // ============================================
  // INIT
  // ============================================
  const init = () => {
    filterButtons.forEach(btn =>
      btn.addEventListener('click', handleFilterClick)
    );

    sortButtons.forEach(btn =>
      btn.addEventListener('click', handleSortClick)
    );

    recipeContainer.addEventListener(
      'click',
      handleFavoriteClick
    );

    recipeContainer.addEventListener(
      'click',
      handleToggleClick
    );

    searchInput?.addEventListener(
      'input',
      handleSearchInput
    );

    clearSearchBtn?.addEventListener(
      'click',
      handleClearSearch
    );

    updateDisplay();

    console.log('✅ RecipeJS Ready');
  };

  return { init };

})();

RecipeApp.init();
