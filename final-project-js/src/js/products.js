// ============================================================================
// PRODUCTS.JS - Products List and Pagination
// ============================================================================

const ITEMS_PER_PAGE = 10;
let allProducts = [];
let filteredProducts = [];
let currentPage = 1;

/**
 * Initialize products module
 */
function initializeProducts() {
  // Mock product data - replace with API call
  allProducts = generateMockProducts(50);
  filteredProducts = [...allProducts];
  
  // Event listeners
  const sortSelect = document.getElementById('sort-select');
  if (sortSelect) {
    sortSelect.addEventListener('change', handleSort);
  }
  
  // Display first page
  displayPage(1);
  
  console.log('Products initialized');
}

/**
 * Generate mock product data
 * @param {number} count - Number of products to generate
 * @returns {Array} Array of product objects
 */
function generateMockProducts(count) {
  const products = [];
  const categories = ['Electronics', 'Clothing', 'Home', 'Sports', 'Books'];
  
  for (let i = 1; i <= count; i++) {
    products.push({
      id: i,
      name: `Product ${i}`,
      description: 'High-quality product with great features',
      price: Math.round(Math.random() * 500 + 10),
      category: categories[Math.floor(Math.random() * categories.length)],
      image: `https://via.placeholder.com/300x250?text=Product+${i}`
    });
  }
  
  return products;
}

/**
 * Display products for specific page
 * @param {number} pageNumber - Page number to display
 */
function displayPage(pageNumber) {
  const startIdx = (pageNumber - 1) * ITEMS_PER_PAGE;
  const endIdx = startIdx + ITEMS_PER_PAGE;
  const pageProducts = filteredProducts.slice(startIdx, endIdx);
  
  // Display products
  const productsList = document.getElementById('products-list');
  if (productsList) {
    productsList.innerHTML = '';
    
    if (pageProducts.length === 0) {
      productsList.innerHTML = '<p style="text-align: center; padding: 2rem;">No products found</p>';
    } else {
      pageProducts.forEach(product => {
        productsList.appendChild(createProductCard(product));
      });
    }
  }
  
  // Update pagination
  updatePagination(pageNumber);
  
  currentPage = pageNumber;
}

/**
 * Create product card element
 * @param {Object} product - Product object
 * @returns {HTMLElement} Product card element
 */
function createProductCard(product) {
  const card = document.createElement('div');
  card.className = 'product-card';
  card.innerHTML = `
    <img src="${product.image}" alt="${product.name}" class="product-card__image">
    <div class="product-card__body">
      <h3 class="product-card__title">${product.name}</h3>
      <p class="product-card__description">${product.description}</p>
      <div class="product-card__footer">
        <span class="product-card__price">${formatCurrency(product.price)}</span>
        <button class="product-card__button" onclick="alert('Added to cart: ${product.name}')">Add to Cart</button>
      </div>
    </div>
  `;
  return card;
}

/**
 * Update pagination controls
 * @param {number} currentPage - Current page number
 */
function updatePagination(currentPage) {
  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const paginationContainer = document.getElementById('pagination');
  
  if (!paginationContainer) return;
  
  paginationContainer.innerHTML = '';
  
  // Previous button
  const prevBtn = document.createElement('button');
  prevBtn.className = `pagination__button ${currentPage === 1 ? 'pagination__button--disabled' : ''}`;
  prevBtn.textContent = '← Previous';
  prevBtn.disabled = currentPage === 1;
  prevBtn.onclick = () => currentPage > 1 && displayPage(currentPage - 1);
  paginationContainer.appendChild(prevBtn);
  
  // Page numbers
  for (let i = 1; i <= totalPages; i++) {
    const pageBtn = document.createElement('button');
    pageBtn.className = `pagination__link ${i === currentPage ? 'pagination__link--active' : ''}`;
    pageBtn.textContent = i;
    pageBtn.onclick = () => displayPage(i);
    paginationContainer.appendChild(pageBtn);
  }
  
  // Next button
  const nextBtn = document.createElement('button');
  nextBtn.className = `pagination__button ${currentPage === totalPages ? 'pagination__button--disabled' : ''}`;
  nextBtn.textContent = 'Next →';
  nextBtn.disabled = currentPage === totalPages;
  nextBtn.onclick = () => currentPage < totalPages && displayPage(currentPage + 1);
  paginationContainer.appendChild(nextBtn);
}

/**
 * Handle sorting
 * @param {Event} event - Change event
 */
function handleSort(event) {
  const sortValue = event.target.value;
  
  switch (sortValue) {
  case 'name-asc':
    filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
    break;
  case 'name-desc':
    filteredProducts.sort((a, b) => b.name.localeCompare(a.name));
    break;
  case 'price-asc':
    filteredProducts.sort((a, b) => a.price - b.price);
    break;
  case 'price-desc':
    filteredProducts.sort((a, b) => b.price - a.price);
    break;
  }
  
  displayPage(1);
}

/**
 * Filter products by search term
 * @param {string} searchTerm - Search term
 */
function filterProductsBySearch(searchTerm) {
  filteredProducts = allProducts.filter(product => 
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.description.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  displayPage(1);
}
