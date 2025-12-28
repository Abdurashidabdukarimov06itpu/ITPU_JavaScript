/**
 * Setup and Configuration Module
 * Handles global setup and utilities
 */

// API Configuration
const API_CONFIG = {
  products: 'https://jsonplaceholder.typicode.com/posts',
  users: 'https://jsonplaceholder.typicode.com/users',
};

// Application State
const AppState = {
  currentPage: 'home',
  currentCategory: 'all',
  currentSort: '',
  searchTerm: '',
  products: [],
  filteredProducts: [],
  gallery: [],
  itemsPerPage: 10,
};

/**
 * Fetch data from API with error handling
 * @param {string} url - API endpoint
 * @returns {Promise} Data from API
 */
async function fetchData(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Fetch error:', error);
    throw error;
  }
}

/**
 * Show error message
 * @param {string} elementId - ID of error element
 * @param {string} message - Error message
 */
function showError(elementId, message) {
  const errorEl = document.getElementById(elementId);
  const errorText = errorEl ? errorEl.querySelector('p') : null;
  
  if (errorEl && errorText) {
    errorText.textContent = message;
    errorEl.style.display = 'block';
  }
}

/**
 * Hide error message
 * @param {string} elementId - ID of error element
 */
function hideError(elementId) {
  const errorEl = document.getElementById(elementId);
  if (errorEl) {
    errorEl.style.display = 'none';
  }
}

/**
 * Show loading spinner
 * @param {string} elementId - ID of loading element
 */
function showLoading(elementId) {
  const loadingEl = document.getElementById(elementId);
  if (loadingEl) {
    loadingEl.style.display = 'flex';
  }
}

/**
 * Hide loading spinner
 * @param {string} elementId - ID of loading element
 */
function hideLoading(elementId) {
  const loadingEl = document.getElementById(elementId);
  if (loadingEl) {
    loadingEl.style.display = 'none';
  }
}

// Export for use in other modules
window.API_CONFIG = API_CONFIG;
window.AppState = AppState;
window.fetchData = fetchData;
window.showError = showError;
window.hideError = hideError;
window.showLoading = showLoading;
window.hideLoading = hideLoading;
