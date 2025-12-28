// ============================================================================
// SEARCH.JS - Search and Filter Functionality
// ============================================================================

/**
 * Search Module - Handles search/filter operations
 * Works in conjunction with ProductsModule for filtering
 */
const SearchModule = (() => {
  let searchTerm = '';
  let filterCriteria = {
    searchTerm: '',
    minPrice: null,
    maxPrice: null,
    category: null
  };

  /**
   * Initialize search module
   */
  function init() {
    const searchInput = document.getElementById('search-input');

    if (searchInput) {
      // Debounced search to avoid excessive filtering
      searchInput.addEventListener(
        'input',
        debounce((e) => {
          handleSearchInput(e);
        }, 300)
      );
    }

    setupFilterControls();
    console.log('Search module initialized');
  }

  /**
   * Handle search input event
   * @param {Event} event - Input event
   */
  function handleSearchInput(event) {
    const term = event.target.value.trim();
    searchTerm = term;
    filterCriteria.searchTerm = term;

    performSearch();
  }

  /**
   * Perform search/filter operation
   */
  function performSearch() {
    try {
      const results = filterProducts(filterCriteria);
      displaySearchResults(results);
      logSearchMetrics(searchTerm, results.length);
    } catch (error) {
      console.error('Search error:', error);
      displaySearchError(error.message);
    }
  }

  /**
   * Filter products based on criteria
   * @param {Object} criteria - Filter criteria
   * @returns {Array} Filtered products
   */
  function filterProducts(criteria) {
    const products = window.allProducts || [];

    // Handle empty products array
    if (!Array.isArray(products) || products.length === 0) {
      return [];
    }

    return products.filter((product) => {
      // Search term filter
      if (criteria.searchTerm) {
        const searchLower = criteria.searchTerm.toLowerCase();
        const matchesName = product.name
          ? product.name.toLowerCase().includes(searchLower)
          : false;
        const matchesDescription = product.description
          ? product.description.toLowerCase().includes(searchLower)
          : false;

        if (!matchesName && !matchesDescription) {
          return false;
        }
      }

      // Price range filter
      if (criteria.minPrice !== null && criteria.minPrice !== undefined) {
        if (product.price < criteria.minPrice) {
          return false;
        }
      }

      if (criteria.maxPrice !== null && criteria.maxPrice !== undefined) {
        if (product.price > criteria.maxPrice) {
          return false;
        }
      }

      // Category filter
      if (criteria.category && criteria.category !== '') {
        if (product.category !== criteria.category) {
          return false;
        }
      }

      return true;
    });
  }

  /**
   * Setup filter control elements
   */
  function setupFilterControls() {
    const priceMinInput = document.getElementById('filter-price-min');
    const priceMaxInput = document.getElementById('filter-price-max');
    const categorySelect = document.getElementById('filter-category');
    const clearButton = document.getElementById('filter-clear');

    // Price filters
    if (priceMinInput) {
      priceMinInput.addEventListener(
        'change',
        debounce((e) => {
          filterCriteria.minPrice = parseFloat(e.target.value) || null;
          performSearch();
        }, 300)
      );
    }

    if (priceMaxInput) {
      priceMaxInput.addEventListener(
        'change',
        debounce((e) => {
          filterCriteria.maxPrice = parseFloat(e.target.value) || null;
          performSearch();
        }, 300)
      );
    }

    // Category filter
    if (categorySelect) {
      categorySelect.addEventListener('change', (e) => {
        filterCriteria.category = e.target.value || null;
        performSearch();
      });
    }

    // Clear all filters
    if (clearButton) {
      clearButton.addEventListener('click', clearFilters);
    }
  }

  /**
   * Clear all filters
   */
  function clearFilters() {
    filterCriteria = {
      searchTerm: '',
      minPrice: null,
      maxPrice: null,
      category: null
    };

    // Reset input fields
    const searchInput = document.getElementById('search-input');
    const priceMinInput = document.getElementById('filter-price-min');
    const priceMaxInput = document.getElementById('filter-price-max');
    const categorySelect = document.getElementById('filter-category');

    if (searchInput) searchInput.value = '';
    if (priceMinInput) priceMinInput.value = '';
    if (priceMaxInput) priceMaxInput.value = '';
    if (categorySelect) categorySelect.value = '';

    performSearch();
    console.log('All filters cleared');
  }

  /**
   * Display search results
   * @param {Array} results - Search results
   */
  function displaySearchResults(results) {
    const resultsContainer = document.getElementById('search-results') ||
                              document.getElementById('products-container');

    if (!resultsContainer) {
      console.warn('Results container not found');
      return;
    }

    if (results.length === 0) {
      resultsContainer.innerHTML = `
        <div class="search-no-results" style="
          padding: 2rem;
          text-align: center;
          grid-column: 1 / -1;
        ">
          <p style="font-size: 1.1rem; color: #666;">
            No products match your search criteria.
          </p>
          <button onclick="window.SearchModule.clearFilters()" style="
            margin-top: 1rem;
            padding: 0.5rem 1rem;
            background: #667eea;
            color: white;
            border: none;
            border-radius: 4px;
            cursor: pointer;
          ">
            Clear Filters
          </button>
        </div>
      `;
      return;
    }

    // If ProductsModule exists and has display function, use it
    if (window.displayProducts && typeof window.displayProducts === 'function') {
      window.displayProducts();
    } else {
      // Fallback: render results manually
      resultsContainer.innerHTML = results
        .map(
          (product) => `
        <div class="product-card" style="border: 1px solid #ddd; padding: 1rem;">
          <h3>${product.name || 'Product'}</h3>
          <p>${product.description || ''}</p>
          <p style="font-weight: bold; color: #667eea;">$${product.price || '0.00'}</p>
        </div>
      `
        )
        .join('');
    }
  }

  /**
   * Display search error
   * @param {string} message - Error message
   */
  function displaySearchError(message) {
    const errorContainer = document.getElementById('search-error');

    if (errorContainer) {
      errorContainer.innerHTML = `
        <div class="error-message" style="
          padding: 1rem;
          background: #fee;
          border: 1px solid #f99;
          border-radius: 4px;
          color: #c33;
        ">
          ${message}
        </div>
      `;

      setTimeout(() => {
        errorContainer.innerHTML = '';
      }, 5000);
    }
  }

  /**
   * Get available categories from products
   * @returns {Array} Array of unique categories
   */
  function getAvailableCategories() {
    const products = window.allProducts || [];
    const categories = new Set();

    products.forEach((product) => {
      if (product.category) {
        categories.add(product.category);
      }
    });

    return Array.from(categories).sort();
  }

  /**
   * Log search metrics for analytics
   * @param {string} term - Search term
   * @param {number} resultCount - Number of results
   */
  function logSearchMetrics(term, resultCount) {
    console.log(`Search: "${term}" returned ${resultCount} results`);
  }

  /**
   * Get current search term
   * @returns {string} Current search term
   */
  function getSearchTerm() {
    return searchTerm;
  }

  /**
   * Get current filter criteria
   * @returns {Object} Current filter criteria
   */
  function getFilterCriteria() {
    return { ...filterCriteria };
  }

  /**
   * Public API
   */
  return {
    init,
    performSearch,
    filterProducts,
    clearFilters,
    getAvailableCategories,
    getSearchTerm,
    getFilterCriteria,
    setupFilterControls
  };
})();

/**
 * Initialize search module (legacy function for backward compatibility)
 */
function initializeSearch() {
  SearchModule.init();
}

/**
 * Handle search input (legacy function)
 * @param {Event} event - Input event
 */
function handleSearchInput(event) {
  SearchModule.handleSearchInput(event);
}

/**
 * Filter products advanced (legacy function)
 * @param {Object} criteria - Filter criteria
 * @returns {Array} Filtered products
 */
function filterProductsAdvanced(criteria) {
  return SearchModule.filterProducts(criteria);
}

/**
 * Get available categories (legacy function)
 * @returns {Array} Array of unique categories
 */
function getAvailableCategories() {
  return SearchModule.getAvailableCategories();
}

/**
 * Filter products by search (legacy function)
 * @param {string} searchTerm - Search term
 */
function filterProductsBySearch(searchTerm) {
  SearchModule.filterProducts({
    searchTerm: searchTerm,
    minPrice: null,
    maxPrice: null,
    category: null
  });
}

// Export to window for use in other modules
window.SearchModule = SearchModule;

