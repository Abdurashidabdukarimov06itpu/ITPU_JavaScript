// ============================================================================
// MAIN.JS - Application Entry Point and Module Coordination
// ============================================================================

/**
 * Application state and configuration
 */
const AppConfig = {
  debug: true,
  version: '1.0.0',
  environment: 'development'
};

/**
 * Initialize the application on DOM loaded
 */
document.addEventListener('DOMContentLoaded', () => {
  try {
    console.log('=== Application Initialization Started ===');
    console.log(`Version: ${AppConfig.version}`);

    // Initialize all modules in correct order
    initializeModules();

    // Setup global error handling
    setupGlobalErrorHandling();

    // Setup keyboard shortcuts
    setupKeyboardShortcuts();

    console.log('=== Application Initialization Complete ===');
  } catch (error) {
    console.error('Critical initialization error:', error);
    showErrorMessage('Application failed to initialize. Please refresh the page.');
  }
});

/**
 * Initialize all application modules
 */
function initializeModules() {
  // Initialize in dependency order
  if (typeof initializeSlider === 'function') {
    initializeSlider();
  }

  if (typeof initializeProducts === 'function') {
    initializeProducts();
  }

  if (typeof SearchModule !== 'undefined') {
    SearchModule.init();
  } else if (typeof initializeSearch === 'function') {
    initializeSearch();
  }

  if (typeof GalleryModule !== 'undefined') {
    GalleryModule.init();
  } else if (typeof initializeGallery === 'function') {
    initializeGallery();
  }

  if (typeof MapModule !== 'undefined') {
    MapModule.init();
  } else if (typeof initializeMap === 'function') {
    initializeMap();
  }

  if (typeof NavigationModule !== 'undefined') {
    NavigationModule.init();
  } else if (typeof initializeNavigation === 'function') {
    initializeNavigation();
  }
}

/**
 * Setup global error handling
 */
function setupGlobalErrorHandling() {
  // Handle uncaught errors
  window.addEventListener('error', (event) => {
    console.error('Uncaught error:', event.error);
    if (AppConfig.debug === false) {
      showErrorMessage('An unexpected error occurred. Please try again.');
    }
  });

  // Handle unhandled promise rejections
  window.addEventListener('unhandledrejection', (event) => {
    console.error('Unhandled promise rejection:', event.reason);
    showErrorMessage('An unexpected error occurred. Please try again.');
  });
}

/**
 * Setup keyboard shortcuts
 */
function setupKeyboardShortcuts() {
  document.addEventListener('keydown', (e) => {
    // Escape key - close modals
    if (e.key === 'Escape') {
      if (typeof GalleryModule !== 'undefined') {
        GalleryModule.closeLightbox();
      }
    }

    // Ctrl/Cmd + K - Focus search (common shortcut)
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      const searchInput = document.getElementById('search-input');
      if (searchInput) {
        searchInput.focus();
      }
    }
  });
}

/**
 * Display error message to user
 * @param {string} message - Error message to display
 */
function showErrorMessage(message) {
  const errorDiv = document.createElement('div');
  errorDiv.className = 'error-message';
  errorDiv.setAttribute('role', 'alert');
  errorDiv.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: #fee;
    border: 2px solid #f99;
    border-radius: 4px;
    padding: 1rem;
    max-width: 400px;
    color: #c33;
    font-weight: 500;
    z-index: 9999;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  `;
  errorDiv.innerHTML = `
    <div style="display: flex; justify-content: space-between; align-items: start;">
      <div>${message}</div>
      <button onclick="this.parentElement.parentElement.remove()" style="
        background: none;
        border: none;
        color: #c33;
        font-size: 1.5rem;
        cursor: pointer;
        padding: 0;
        margin-left: 1rem;
      ">×</button>
    </div>
  `;

  document.body.appendChild(errorDiv);

  // Auto-remove after 5 seconds
  setTimeout(() => {
    errorDiv.remove();
  }, 5000);
}

/**
 * Display success message to user
 * @param {string} message - Success message to display
 */
function showSuccessMessage(message) {
  const successDiv = document.createElement('div');
  successDiv.className = 'success-message';
  successDiv.setAttribute('role', 'status');
  successDiv.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: #efe;
    border: 2px solid #9f9;
    border-radius: 4px;
    padding: 1rem;
    max-width: 400px;
    color: #3c3;
    font-weight: 500;
    z-index: 9999;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  `;
  successDiv.innerHTML = `
    <div style="display: flex; justify-content: space-between; align-items: start;">
      <div>${message}</div>
      <button onclick="this.parentElement.parentElement.remove()" style="
        background: none;
        border: none;
        color: #3c3;
        font-size: 1.5rem;
        cursor: pointer;
        padding: 0;
        margin-left: 1rem;
      ">×</button>
    </div>
  `;

  document.body.appendChild(successDiv);

  // Auto-remove after 5 seconds
  setTimeout(() => {
    successDiv.remove();
  }, 5000);
}

/**
 * Display loading spinner
 * @returns {HTMLElement} Spinner element
 */
function showLoadingSpinner() {
  const spinner = document.createElement('div');
  spinner.className = 'loading';
  spinner.style.cssText = `
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 2rem;
  `;
  spinner.innerHTML = `
    <div class="loading__spinner" style="
      border: 4px solid #f3f3f3;
      border-top: 4px solid #667eea;
      border-radius: 50%;
      width: 40px;
      height: 40px;
      animation: spin 1s linear infinite;
    "></div>
  `;

  // Add animation
  const style = document.createElement('style');
  style.textContent = `
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
  `;
  document.head.appendChild(style);

  return spinner;
}

/**
 * Format currency for display
 * @param {number} amount - Amount to format
 * @param {string} currency - Currency code (default: USD)
 * @returns {string} Formatted currency string
 */
function formatCurrency(amount, currency = 'USD') {
  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency
    }).format(amount);
  } catch (error) {
    console.error('Currency formatting error:', error);
    return `$${amount.toFixed(2)}`;
  }
}

/**
 * Fetch data from API with error handling
 * @param {string} url - API endpoint URL
 * @param {Object} options - Fetch options
 * @returns {Promise} Promise with API response
 */
async function fetchData(url, options = {}) {
  try {
    const response = await fetch(url, options);

    if (!response.ok) {
      throw new Error(
        `HTTP error! status: ${response.status} - ${response.statusText}`
      );
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Fetch error:', error);
    showErrorMessage(`Failed to load data: ${error.message}`);
    throw error;
  }
}

/**
 * Debounce function to prevent excessive function calls
 * @param {Function} func - Function to debounce
 * @param {number} delay - Delay in milliseconds
 * @returns {Function} Debounced function
 */
function debounce(func, delay) {
  let timeoutId;

  return function debounced(...args) {
    clearTimeout(timeoutId);

    timeoutId = setTimeout(() => {
      func.apply(this, args);
    }, delay);
  };
}

/**
 * Throttle function to limit function call frequency
 * @param {Function} func - Function to throttle
 * @param {number} limit - Time limit in milliseconds
 * @returns {Function} Throttled function
 */
function throttle(func, limit) {
  let inThrottle;

  return function throttled(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;

      setTimeout(() => {
        inThrottle = false;
      }, limit);
    }
  };
}

/**
 * Check if device is mobile
 * @returns {boolean} True if mobile device
 */
function isMobileDevice() {
  return (
    typeof window !== 'undefined' &&
    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent
    )
  );
}

/**
 * Get query parameter from URL
 * @param {string} param - Parameter name
 * @returns {string|null} Parameter value or null
 */
function getQueryParam(param) {
  const params = new URLSearchParams(window.location.search);
  return params.get(param);
}

/**
 * Update URL without reload
 * @param {string} path - New path
 * @param {string} title - Page title
 */
function updateUrl(path, title = '') {
  window.history.pushState(null, title, path);
}

/**
 * Generate unique ID
 * @returns {string} Unique ID
 */
function generateId() {
  return `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Log application metrics
 * @param {string} event - Event name
 * @param {Object} data - Event data
 */
function logMetrics(event, data = {}) {
  if (AppConfig.debug) {
    console.log(`[Metrics] ${event}:`, data);
  }
}

// Export utility functions to window
window.AppConfig = AppConfig;
window.showErrorMessage = showErrorMessage;
window.showSuccessMessage = showSuccessMessage;
window.showLoadingSpinner = showLoadingSpinner;
window.formatCurrency = formatCurrency;
window.fetchData = fetchData;
window.debounce = debounce;
window.throttle = throttle;
window.isMobileDevice = isMobileDevice;
window.getQueryParam = getQueryParam;
window.updateUrl = updateUrl;
window.generateId = generateId;
window.logMetrics = logMetrics;
