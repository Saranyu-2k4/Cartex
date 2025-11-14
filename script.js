// Store data with products
const storesData = {
    storeA: {
        name: "Store A - Fresh Groceries",
        rating: "⭐⭐⭐⭐⭐",
        description: "Fresh fruits and vegetables delivered daily",
        products: ["Apple", "Banana", "Orange"]
    },
    storeB: {
        name: "Store B - Tech Hub",
        rating: "⭐⭐⭐⭐⭐",
        description: "Latest electronics and computer accessories",
        products: ["Laptop", "Keyboard", "Mouse"]
    },
    storeC: {
        name: "Store C - Fashion Outlet",
        rating: "⭐⭐⭐⭐",
        description: "Trendy clothing for all occasions",
        products: ["T-shirt", "Jeans", "Shoes"]
    }
};

// Shopping cart array to store added items
let shoppingCart = [];

// Function to display stores on the stores page
function displayStores() {
    const storesGrid = document.getElementById('storesGrid');
    if (!storesGrid) return;

    Object.keys(storesData).forEach(storeId => {
        const store = storesData[storeId];
        
        const storeCard = document.createElement('div');
        storeCard.className = 'store-card';
        storeCard.innerHTML = `
            <h3>${store.name}</h3>
            <div class="store-rating">${store.rating}</div>
            <p class="store-description">${store.description}</p>
            <button class="btn btn-primary" onclick="viewProducts('${storeId}')">View Products</button>
        `;
        
        storesGrid.appendChild(storeCard);
    });
}

// Function to display products for a selected store
function viewProducts(storeId) {
    const store = storesData[storeId];
    const productsSection = document.getElementById('productsSection');
    const storeName = document.getElementById('storeName');
    const productsList = document.getElementById('productsList');
    
    if (!productsSection || !storeName || !productsList) return;

    storeName.textContent = store.name;
    productsList.innerHTML = '';

    store.products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <h4>${product}</h4>
            <button class="btn btn-secondary" onclick="addToCart('${store.name}', '${product}')">Add to Cart</button>
        `;
        productsList.appendChild(productCard);
    });

    productsSection.style.display = 'block';
    productsSection.scrollIntoView({ behavior: 'smooth' });
}

// Function to add item to cart
function addToCart(storeName, productName) {
    const cartItem = {
        store: storeName,
        product: productName,
        timestamp: new Date().toISOString()
    };
    
    shoppingCart.push(cartItem);
    
    console.log('Cart updated:', shoppingCart);
    
    showCartNotification();
}

// Function to show cart notification
function showCartNotification() {
    const notification = document.getElementById('cartNotification');
    if (!notification) return;
    
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 2000);
}

// Function to search for products across all stores
function searchProducts() {
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');
    const searchResultsTitle = document.getElementById('searchResultsTitle');
    const searchResultsList = document.getElementById('searchResultsList');
    const productsSection = document.getElementById('productsSection');
    
    if (!searchInput || !searchResults || !searchResultsTitle || !searchResultsList) return;
    
    const searchTerm = searchInput.value.trim().toLowerCase();
    
    if (searchTerm === '') {
        searchResults.style.display = 'none';
        const productsList = document.getElementById('productsList');
        if (productsSection && productsList && productsList.children.length > 0) {
            productsSection.style.display = 'block';
        }
        return;
    }
    
    const matchingProducts = [];
    
    Object.keys(storesData).forEach(storeId => {
        const store = storesData[storeId];
        store.products.forEach(product => {
            if (product.toLowerCase().includes(searchTerm)) {
                matchingProducts.push({
                    productName: product,
                    storeName: store.name,
                    storeId: storeId
                });
            }
        });
    });
    
    searchResultsList.innerHTML = '';
    
    if (matchingProducts.length === 0) {
        searchResultsTitle.textContent = `No products found for "${searchInput.value}"`;
        searchResults.style.display = 'block';
        productsSection.style.display = 'none';
    } else {
        searchResultsTitle.textContent = `Search Results for "${searchInput.value}" (${matchingProducts.length} found)`;
        
        matchingProducts.forEach(item => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card search-result-card';
            productCard.innerHTML = `
                <h4>${item.productName}</h4>
                <p class="store-info">From: ${item.storeName}</p>
                <button class="btn btn-secondary" onclick="addToCart('${item.storeName}', '${item.productName}')">Add to Cart</button>
            `;
            searchResultsList.appendChild(productCard);
        });
        
        searchResults.style.display = 'block';
        productsSection.style.display = 'none';
        searchResults.scrollIntoView({ behavior: 'smooth' });
    }
}

// Function to handle Enter key press in search input
function handleSearchKeyPress(event) {
    if (event.key === 'Enter') {
        searchProducts();
    }
}

// Function to switch between sign-up tabs
function switchTab(tabName) {
    const customerTab = document.getElementById('customerTab');
    const storeOwnerTab = document.getElementById('storeOwnerTab');
    const customerForm = document.getElementById('customerForm');
    const storeOwnerForm = document.getElementById('storeOwnerForm');
    
    if (!customerTab || !storeOwnerTab || !customerForm || !storeOwnerForm) return;

    if (tabName === 'customer') {
        customerTab.classList.add('active');
        storeOwnerTab.classList.remove('active');
        customerForm.classList.add('active');
        storeOwnerForm.classList.remove('active');
    } else if (tabName === 'storeOwner') {
        storeOwnerTab.classList.add('active');
        customerTab.classList.remove('active');
        storeOwnerForm.classList.add('active');
        customerForm.classList.remove('active');
    }
}

// Function to handle sign-up form submission
function handleSignup(event, userType) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    
    const userData = {
        type: userType,
        name: formData.get('name'),
        email: formData.get('email'),
        password: formData.get('password')
    };
    
    if (userType === 'storeOwner') {
        userData.storeName = formData.get('storeName');
    }
    
    console.log('Sign-up data:', userData);
    
    const successMessage = document.getElementById('successMessage');
    if (successMessage) {
        successMessage.classList.add('show');
        form.reset();
        
        setTimeout(() => {
            successMessage.classList.remove('show');
        }, 3000);
    }
}

// Initialize the page based on current HTML file
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('storesGrid')) {
        displayStores();
    }
});
