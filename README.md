# NutriPlan - JavaScript Practice Project

Get started with this NutriPlan project! All the visual elements are already built - your job is to add the JavaScript logic.

## What Is This?

NutriPlan is a web app for managing food, nutrition tracking, and meal planning. HTML and CSS are pre-built - focus on implementing the JS functionality.

##  How Files Are Organized

```
starter/
├── index.html          # Primary HTML file (complete)
├── README.md           # Documentation
└── src/
    ├── css/
    │   └── style.css   # Styling (complete)
    └── js/
        ├── main.js           # Main file (build here)
        ├── api/
        │   └── mealdb.js     # API functions (build here)
        ├── state/
        │   └── appState.js   # App state (build here)
        └── ui/
            └── components.js  # UI helpers (build here)
```

##  Quick Start Guide

1. Launch `index.html` in your browser to preview the interface
2. Begin coding the JavaScript modules
3. Start with `src/js/api/mealdb.js` - get data from the API
4. Move to `src/js/main.js` to render and show content

##  API Endpoints

### TheMealDB API (Free Access, No Key Needed)

Base URL: `https://www.themealdb.com/api/json/v1/1/`

| Route | What It Does | Demo Link |
|-------|--------------|-----------|
| `/categories.php` | Lists all categories | [View](https://www.themealdb.com/api/json/v1/1/categories.php) |
| `/search.php?s={term}` | Find meals by name | [View](https://www.themealdb.com/api/json/v1/1/search.php?s=chicken) |
| `/lookup.php?i={id}` | Fetch meal details | [View](https://www.themealdb.com/api/json/v1/1/lookup.php?i=52772) |
| `/filter.php?c={cat}` | Get by category | [View](https://www.themealdb.com/api/json/v1/1/filter.php?c=Seafood) |
| `/filter.php?a={origin}` | Get by origin | [View](https://www.themealdb.com/api/json/v1/1/filter.php?a=Italian) |
| `/random.php` | Fetch random meal | [View](https://www.themealdb.com/api/json/v1/1/random.php) |

##  Implementation Checklist

### Phase 1: Core Features
- [ ] Load meal categories and render them in `#categories-grid`
- [ ] Load recipes and render them in `#recipes-grid`
- [ ] Remove the loading overlay after content loads
- [ ] Show the number of recipes found

### Phase 2: User Interactions
- [ ] Build search feature (using `#search-input`)
- [ ] Enable category filtering on click
- [ ] Display recipe details on card click

### Phase 3: Page Routing
- [ ] Set up sidebar menu navigation
- [ ] Build multiple views (Meals, Products, Food Log)

### Phase 4: Extra Features
- [ ] Show loading indicators during API calls
- [ ] Handle API failures gracefully
- [ ] Store favorite items locally

##  Important DOM Elements

### Meals View
| Element | Role |
|---------|------|
| `#app-loading-overlay` | Splash screen (hide after loading) |
| `#categories-grid` | Where category cards go |
| `#recipes-grid` | Where recipe cards go |
| `#search-input` | Text field for searching |
| `#recipes-count` | Shows total recipes found |

### Products View
| Element | Role |
|---------|------|
| `#products-section` | Products page wrapper (toggle visibility) |
| `#product-search-input` | Search by product name |
| `#barcode-input` | Enter barcode number |
| `#search-product-btn` | Trigger product search |
| `#lookup-barcode-btn` | Trigger barcode lookup |
| `#products-grid` | Where product cards go |
| `#products-count` | Shows total products found |
| `.nutri-score-filter` | Grade filter buttons |

### Food Log View
| Element | Role |
|---------|------|
| `#foodlog-section` | Food log wrapper (toggle visibility) |
| `#foodlog-date` | Shows today's date |
| `#foodlog-today-section` | Daily nutrition summary |
| `#logged-items-list` | List of logged foods |
| `#weekly-chart` | Chart area (uses Plotly) |
| `#clear-foodlog` | Button to clear log |
| `.quick-log-btn` | Quick action buttons |

##  Helpful Hints

1. **Keep It Simple**: Begin by logging API data to console
2. **Use Modules**: This project uses ES6 modules (`type="module"`)
3. **Debug Often**: Watch for TODO notes and errors in console
4. **Study The Design**: Skeleton loaders reveal the expected layout
5. **Show/Hide Sections**: Use `style.display = "none"` or `style.display = ""` to toggle visibility
6. **Track Current Page**: Store active page in your app state

##  Page Switching Logic

Toggle section visibility to navigate:
- **Meals View**: Display `#search-filters-section`, `#meal-categories-section`, `#all-recipes-section`
- **Products View**: Display `#products-section`
- **Food Log View**: Display `#foodlog-section`
