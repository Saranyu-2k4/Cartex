// ========================================
// AUTHENTICATION & LOCAL STORAGE SYSTEM
// ========================================
// NOTE: This system uses localStorage for demonstration purposes.
// For production use, replace with a proper backend database and authentication service.

// ===== USER MANAGEMENT =====

/**
 * Get all users from localStorage
 * @returns {Array} Array of user objects
 */
function getUsers() {
    const users = localStorage.getItem('users');
    return users ? JSON.parse(users) : [];
}

/**
 * Save a new user to localStorage
 * @param {Object} user - User object {name, email, password, role}
 * @returns {Object} The saved user with generated ID
 */
function saveUser(user) {
    const users = getUsers();
    // Generate unique ID
    const newUser = {
        id: 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
        ...user,
        createdAt: new Date().toISOString()
    };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    return newUser;
}

/**
 * Get currently logged-in user from localStorage
 * @returns {Object|null} Current user object or null if not logged in
 */
function getCurrentUser() {
    const currentUser = localStorage.getItem('currentUser');
    return currentUser ? JSON.parse(currentUser) : null;
}

/**
 * Set the current logged-in user
 * @param {Object} user - User object to set as current
 */
function setCurrentUser(user) {
    if (user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
    } else {
        localStorage.removeItem('currentUser');
    }
}

/**
 * Logout current user and redirect to home page
 */
function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

/**
 * Check if user is logged in as Store Owner
 * @returns {boolean} True if current user is a store owner
 */
function isStoreOwner() {
    const user = getCurrentUser();
    return user && user.role === 'Store Owner';
}

/**
 * Check if user is logged in
 * @returns {boolean} True if user is logged in
 */
function isLoggedIn() {
    return getCurrentUser() !== null;
}

/**
 * Require login - redirect to login page if not logged in
 */
function requireLogin() {
    if (!isLoggedIn()) {
        window.location.href = 'login.html';
        return false;
    }
    return true;
}

/**
 * Require store owner - redirect if not store owner
 */
function requireStoreOwner() {
    if (!requireLogin()) return false;
    if (!isStoreOwner()) {
        alert('Access denied. This page is only for store owners.');
        window.location.href = 'index.html';
        return false;
    }
    return true;
}

/**
 * Authenticate user with email and password
 * @param {string} email - User email
 * @param {string} password - User password
 * @returns {Object|null} User object if authentication successful, null otherwise
 */
function authenticateUser(email, password) {
    const users = getUsers();
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    return user || null;
}

/**
 * Update user profile
 * @param {string} userId - User ID
 * @param {Object} updates - Object with fields to update
 * @returns {Object|null} Updated user or null if not found
 */
function updateUser(userId, updates) {
    const users = getUsers();
    const index = users.findIndex(u => u.id === userId);
    if (index !== -1) {
        users[index] = { ...users[index], ...updates };
        localStorage.setItem('users', JSON.stringify(users));
        
        // Update currentUser if it's the logged-in user
        const currentUser = getCurrentUser();
        if (currentUser && currentUser.id === userId) {
            setCurrentUser(users[index]);
        }
        
        return users[index];
    }
    return null;
}

// ===== STORE MANAGEMENT (for Store Owners) =====

/**
 * Get all stores from localStorage (merges with default catalog)
 * @returns {Array} Array of store objects
 */
function getAllStoresFromStorage() {
    const stores = localStorage.getItem('stores');
    return stores ? JSON.parse(stores) : [];
}

/**
 * Save a new store to localStorage
 * @param {Object} store - Store object
 * @returns {Object} The saved store with generated ID
 * @throws {Error} If localStorage quota is exceeded
 */
function saveStoreToStorage(store) {
    const stores = getAllStoresFromStorage();
    const newStore = {
        id: 'store_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
        ...store,
        products: [],
        productsCount: 0,
        createdAt: new Date().toISOString()
    };
    stores.push(newStore);
    
    try {
        localStorage.setItem('stores', JSON.stringify(stores));
        return newStore;
    } catch (e) {
        // Handle quota exceeded error
        if (e.name === 'QuotaExceededError' || e.code === 22) {
            throw new Error('Storage quota exceeded. Please use smaller images or clear some data.');
        }
        throw e;
    }
}

/**
 * Get stores owned by a specific user
 * @param {string} ownerId - User ID of the owner
 * @returns {Array} Array of stores owned by the user
 */
function getStoresByOwner(ownerId) {
    const stores = getAllStoresFromStorage();
    return stores.filter(store => store.ownerId === ownerId);
}

// ===== PRODUCT MANAGEMENT (for Store Owners) =====

/**
 * Get all products from localStorage (merges with default catalog)
 * @returns {Array} Array of product objects
 */
function getAllProductsFromStorage() {
    const products = localStorage.getItem('products');
    return products ? JSON.parse(products) : [];
}

/**
 * Save a new product to localStorage
 * @param {Object} product - Product object
 * @returns {Object} The saved product with generated ID
 * @throws {Error} If localStorage quota is exceeded
 */
function saveProductToStorage(product) {
    const products = getAllProductsFromStorage();
    const newProduct = {
        id: 'prod_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
        slug: product.name.toLowerCase().replace(/\s+/g, '-'),
        ...product,
        popularity: product.sold || 0,
        createdAt: new Date().toISOString()
    };
    products.push(newProduct);
    
    try {
        localStorage.setItem('products', JSON.stringify(products));
        
        // Update store's product count
        updateStoreProductCount(product.storeId);
        
        return newProduct;
    } catch (e) {
        // Handle quota exceeded error
        if (e.name === 'QuotaExceededError' || e.code === 22) {
            throw new Error('Storage quota exceeded. Please use smaller images or clear some data.');
        }
        throw e;
    }
}

/**
 * Update a store's product count
 * @param {string} storeId - Store ID
 */
function updateStoreProductCount(storeId) {
    const stores = getAllStoresFromStorage();
    const products = getAllProductsFromStorage();
    
    const storeIndex = stores.findIndex(s => s.id === storeId);
    if (storeIndex !== -1) {
        stores[storeIndex].productsCount = products.filter(p => p.storeId === storeId).length;
        localStorage.setItem('stores', JSON.stringify(stores));
    }
}

/**
 * Get products by store ID
 * @param {string} storeId - Store ID
 * @returns {Array} Array of products for the store
 */
function getProductsByStore(storeId) {
    const products = getAllProductsFromStorage();
    return products.filter(p => p.storeId === storeId);
}

// ===== CART MANAGEMENT =====

/**
 * Get cart items from localStorage
 * @returns {Array} Array of cart items
 */
function getCartItems() {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
}

/**
 * Add item to cart
 * @param {Object} product - Product object to add
 * @param {number} quantity - Quantity to add (default: 1)
 */
function addToCart(product, quantity = 1) {
    const cart = getCartItems();
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            ...product,
            quantity: quantity
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

/**
 * Remove item from cart
 * @param {string} productId - Product ID to remove
 */
function removeFromCart(productId) {
    let cart = getCartItems();
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

/**
 * Update cart item quantity
 * @param {string} productId - Product ID
 * @param {number} quantity - New quantity
 */
function updateCartQuantity(productId, quantity) {
    const cart = getCartItems();
    const item = cart.find(item => item.id === productId);
    
    if (item) {
        if (quantity <= 0) {
            removeFromCart(productId);
        } else {
            item.quantity = quantity;
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartCount();
        }
    }
}

/**
 * Clear all items from cart
 */
function clearCart() {
    localStorage.setItem('cart', JSON.stringify([]));
    updateCartCount();
}

/**
 * Update cart count badge in navigation
 */
function updateCartCount() {
    const cartCountElements = document.querySelectorAll('#nav-cart-count, .cart-count-badge');
    const cart = getCartItems();
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    cartCountElements.forEach(element => {
        if (element) {
            element.textContent = totalItems;
            element.style.display = totalItems > 0 ? 'inline' : 'none';
        }
    });
}

// ===== GEOLOCATION & DISTANCE CALCULATION =====

/**
 * Get customer's current location using browser geolocation API
 * @param {Function} callback - Callback function receives {lat, lon} or error
 */
function getCustomerLocation(callback) {
    // Check if geolocation is available
    if (!navigator.geolocation) {
        callback(null, 'Geolocation is not supported by your browser');
        return;
    }

    // Try to get cached location first
    const cachedLocation = localStorage.getItem('customerLocation');
    const cacheTime = localStorage.getItem('customerLocationTime');
    const now = Date.now();
    const CACHE_DURATION = 30 * 60 * 1000; // 30 minutes

    // Use cached location if it's recent
    if (cachedLocation && cacheTime && (now - parseInt(cacheTime)) < CACHE_DURATION) {
        callback(JSON.parse(cachedLocation), null);
        return;
    }

    // Get fresh location
    navigator.geolocation.getCurrentPosition(
        (position) => {
            const location = {
                lat: position.coords.latitude,
                lon: position.coords.longitude
            };
            // Cache the location
            localStorage.setItem('customerLocation', JSON.stringify(location));
            localStorage.setItem('customerLocationTime', now.toString());
            callback(location, null);
        },
        (error) => {
            let errorMessage = 'Unable to get your location';
            switch (error.code) {
                case error.PERMISSION_DENIED:
                    errorMessage = 'Location permission denied. Please enable location access.';
                    break;
                case error.POSITION_UNAVAILABLE:
                    errorMessage = 'Location information unavailable.';
                    break;
                case error.TIMEOUT:
                    errorMessage = 'Location request timed out.';
                    break;
            }
            callback(null, errorMessage);
        },
        {
            enableHighAccuracy: false,
            timeout: 10000,
            maximumAge: 0
        }
    );
}

/**
 * Calculate distance between two coordinates using Haversine formula
 * @param {number} lat1 - Latitude of first point
 * @param {number} lon1 - Longitude of first point
 * @param {number} lat2 - Latitude of second point
 * @param {number} lon2 - Longitude of second point
 * @returns {number} Distance in kilometers
 */
function getDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Earth's radius in kilometers
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a =
        Math.sin(dLat / 2) ** 2 +
        Math.cos(lat1 * Math.PI / 180) *
        Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLon / 2) ** 2;
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}

/**
 * Calculate distances for all stores based on customer location
 * @param {Object} customerLocation - Customer's location {lat, lon}
 * @returns {Array} Stores with calculated distance property
 */
function calculateStoreDistances(customerLocation) {
    // Get all stores from both catalog and custom stores
    const customStores = getAllStoresFromStorage();
    const allStores = [...storesCatalog, ...customStores];

    // Calculate distance for each store
    return allStores.map(store => {
        if (store.latitude !== undefined && store.longitude !== undefined) {
            const distance = getDistance(
                customerLocation.lat,
                customerLocation.lon,
                store.latitude,
                store.longitude
            );
            return {
                ...store,
                distance: Math.round(distance * 10) / 10 // Round to 1 decimal
            };
        }
        // For old stores without lat/lon, use default distance
        return {
            ...store,
            distance: store.distance || 5.0
        };
    });
}

// ===== LEAFLET MAP PICKER FOR STORE LOCATION =====

/**
 * Initialize the interactive map for store location selection
 * Used on add-store.html page
 */
function initMapPicker() {
    // Check if we're on the add-store page
    const mapContainer = document.getElementById('mapPicker');
    if (!mapContainer) {
        return;
    }

    // Check if Leaflet library loaded successfully
    if (typeof L === 'undefined') {
        window.mapInitialized = false;
        mapContainer.innerHTML = '<div style="padding: 2rem; text-align: center; background: #fff3cd; color: #856404; border-radius: 8px;">' +
            '<p style="margin: 0; font-weight: 600;">⚠️ Map Failed to Load</p>' +
            '<p style="margin: 0.5rem 0 0; font-size: 0.875rem;">Please check your internet connection and refresh the page to add your store.</p>' +
            '</div>';
        console.error('Leaflet library (L) is not loaded. Cannot initialize map.');
        return;
    }

    // Default center: Try to get user's location, otherwise use NYC
    let defaultLat = 40.7128;
    let defaultLon = -74.0060;

    // Try to get customer's location for map center
    getCustomerLocation((location, error) => {
        if (!error && location) {
            defaultLat = location.lat;
            defaultLon = location.lon;
        }

        try {
            // Initialize the map
            window.storeMap = L.map('mapPicker').setView([defaultLat, defaultLon], 13);

            // Add OpenStreetMap tiles
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
                maxZoom: 19
            }).addTo(window.storeMap);

            // Handle map clicks to place/move marker
            window.storeMap.on('click', function(e) {
                placeMarker(e.latlng);
            });

            // Mark map as successfully initialized
            window.mapInitialized = true;
        } catch (err) {
            window.mapInitialized = false;
            mapContainer.innerHTML = '<div style="padding: 2rem; text-align: center; background: #f8d7da; color: #721c24; border-radius: 8px;">' +
                '<p style="margin: 0; font-weight: 600;">❌ Map Initialization Failed</p>' +
                '<p style="margin: 0.5rem 0 0; font-size: 0.875rem;">Please refresh the page to add your store.</p>' +
                '</div>';
            console.error('Error initializing Leaflet map:', err);
        }
    });
}

/**
 * Place or move marker on the map
 * @param {Object} latlng - Leaflet LatLng object with lat and lng properties
 */
function placeMarker(latlng) {
    // Remove existing marker if any
    if (window.storeMarker) {
        window.storeMap.removeLayer(window.storeMarker);
    }

    // Create new marker at clicked location
    window.storeMarker = L.marker(latlng, {
        draggable: true,
        autoPan: true
    }).addTo(window.storeMap);

    // Save coordinates
    window.selectedLat = latlng.lat;
    window.selectedLon = latlng.lng;

    // Update display
    updateCoordinatesDisplay(latlng.lat, latlng.lng);

    // Handle marker drag
    window.storeMarker.on('dragend', function(e) {
        const newLatLng = e.target.getLatLng();
        window.selectedLat = newLatLng.lat;
        window.selectedLon = newLatLng.lng;
        updateCoordinatesDisplay(newLatLng.lat, newLatLng.lng);
    });

    // Add popup to marker
    window.storeMarker.bindPopup(`<b>Store Location</b><br>Drag to adjust`).openPopup();
}

/**
 * Update the coordinates display
 * @param {number} lat - Latitude
 * @param {number} lon - Longitude
 */
function updateCoordinatesDisplay(lat, lon) {
    const coordsDisplay = document.getElementById('coordsDisplay');
    const coordsContainer = document.getElementById('selectedCoordinates');
    
    if (coordsDisplay && coordsContainer) {
        coordsDisplay.textContent = `${lat.toFixed(6)}, ${lon.toFixed(6)}`;
        coordsContainer.style.display = 'block';
    }
}

// ===== IMAGE UPLOAD HELPERS =====

/**
 * Convert image file to Base64 string
 * @param {File} file - Image file
 * @param {Function} callback - Callback function receives Base64 string
 */
function imageToBase64(file, callback) {
    const reader = new FileReader();
    reader.onload = function(e) {
        callback(e.target.result);
    };
    reader.readAsDataURL(file);
}

/**
 * Setup drag-and-drop functionality for an image upload zone
 * @param {HTMLElement} dropZone - Drop zone element
 * @param {HTMLElement} preview - Image preview element
 * @param {Function} onImageLoaded - Callback function receives Base64 string
 */
function setupDropZone(dropZone, preview, onImageLoaded) {
    let imageBase64 = null;
    const MAX_FILE_SIZE = 800 * 1024; // 800 KB limit to prevent localStorage quota issues
    
    // Prevent default drag behaviors
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, preventDefaults, false);
        document.body.addEventListener(eventName, preventDefaults, false);
    });
    
    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }
    
    // Highlight drop zone when item is dragged over
    ['dragenter', 'dragover'].forEach(eventName => {
        dropZone.addEventListener(eventName, highlight, false);
    });
    
    ['dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, unhighlight, false);
    });
    
    function highlight(e) {
        dropZone.classList.add('drag-over');
    }
    
    function unhighlight(e) {
        dropZone.classList.remove('drag-over');
    }
    
    // Handle dropped files
    dropZone.addEventListener('drop', handleDrop, false);
    
    function handleDrop(e) {
        const dt = e.dataTransfer;
        const files = dt.files;
        handleFiles(files);
    }
    
    // Handle file input click
    dropZone.addEventListener('click', () => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*';
        input.onchange = (e) => handleFiles(e.target.files);
        input.click();
    });
    
    function handleFiles(files) {
        if (files.length > 0) {
            const file = files[0];
            
            // Validate file type
            if (!file.type.startsWith('image/')) {
                alert('Please upload an image file.');
                return;
            }
            
            // Validate file size (CRITICAL: prevent localStorage quota exceeded errors)
            if (file.size > MAX_FILE_SIZE) {
                const sizeMB = (file.size / 1024 / 1024).toFixed(2);
                const maxMB = (MAX_FILE_SIZE / 1024 / 1024).toFixed(2);
                alert(`Image is too large (${sizeMB} MB). Please upload an image smaller than ${maxMB} MB to prevent storage issues.`);
                return;
            }
            
            // Convert to Base64
            imageToBase64(file, (base64) => {
                imageBase64 = base64;
                preview.src = base64;
                preview.style.display = 'block';
                dropZone.querySelector('.drop-text').style.display = 'none';
                if (onImageLoaded) {
                    onImageLoaded(base64);
                }
            });
        }
    }
}

// ===== REVIEW & RATING SYSTEM =====

/**
 * Add a review to a store
 * @param {string} storeId - Store ID
 * @param {number} stars - Rating (1-5 stars)
 * @param {string} reviewText - Review text (optional)
 * @returns {Object|null} Updated store or null if failed
 */
function addReview(storeId, stars, reviewText = '') {
    const user = getCurrentUser();
    if (!user || user.role !== 'Customer') {
        alert('Only customers can add reviews.');
        return null;
    }
    
    // Get stores from both localStorage and catalog
    const customStores = getAllStoresFromStorage();
    const allStores = [...storesCatalog, ...customStores];
    const storeIndex = allStores.findIndex(s => s.id === storeId);
    
    if (storeIndex === -1) {
        alert('Store not found.');
        return null;
    }
    
    const store = allStores[storeIndex];
    
    // Initialize reviews array if it doesn't exist
    if (!store.reviews) {
        store.reviews = [];
    }
    
    // Check if user already reviewed this store
    const existingReviewIndex = store.reviews.findIndex(r => r.userId === user.id);
    
    const newReview = {
        userId: user.id,
        userName: user.name,
        stars: stars,
        text: reviewText,
        date: new Date().toISOString()
    };
    
    if (existingReviewIndex !== -1) {
        // Update existing review
        store.reviews[existingReviewIndex] = newReview;
    } else {
        // Add new review
        store.reviews.push(newReview);
    }
    
    // Recalculate average rating
    const totalStars = store.reviews.reduce((sum, review) => sum + review.stars, 0);
    store.rating = totalStars / store.reviews.length;
    store.ratingCount = store.reviews.length;
    
    // Save updated store
    if (store.id.startsWith('store_')) {
        // Custom store - update in localStorage
        const customStoreIndex = customStores.findIndex(s => s.id === storeId);
        if (customStoreIndex !== -1) {
            customStores[customStoreIndex] = store;
            localStorage.setItem('stores', JSON.stringify(customStores));
        }
    } else {
        // Catalog store - save review data separately
        const catalogReviews = JSON.parse(localStorage.getItem('catalogStoreReviews') || '{}');
        catalogReviews[storeId] = {
            rating: store.rating,
            ratingCount: store.ratingCount,
            reviews: store.reviews
        };
        localStorage.setItem('catalogStoreReviews', JSON.stringify(catalogReviews));
    }
    
    return store;
}

/**
 * Get reviews for a store
 * @param {string} storeId - Store ID
 * @returns {Array} Array of reviews
 */
function getStoreReviews(storeId) {
    const customStores = getAllStoresFromStorage();
    const store = customStores.find(s => s.id === storeId);
    
    if (store && store.reviews) {
        return store.reviews;
    }
    
    // Check catalog store reviews
    const catalogReviews = JSON.parse(localStorage.getItem('catalogStoreReviews') || '{}');
    return catalogReviews[storeId]?.reviews || [];
}

/**
 * Get store with reviews merged
 * @param {string} storeId - Store ID
 * @returns {Object|null} Store object with reviews
 */
function getStoreWithReviews(storeId) {
    const customStores = getAllStoresFromStorage();
    let store = customStores.find(s => s.id === storeId);
    
    if (!store) {
        store = storesCatalog.find(s => s.id === storeId);
        if (store) {
            // Merge catalog store with review data
            const catalogReviews = JSON.parse(localStorage.getItem('catalogStoreReviews') || '{}');
            const reviewData = catalogReviews[storeId];
            if (reviewData) {
                store = {
                    ...store,
                    rating: reviewData.rating,
                    ratingCount: reviewData.ratingCount,
                    reviews: reviewData.reviews
                };
            }
        }
    }
    
    return store;
}

// ===== NAVIGATION & UI HELPERS =====

/**
 * Update navigation bar based on login status
 * Call this on page load to show/hide login/logout/profile links
 */
function updateNavigation() {
    const user = getCurrentUser();
    
    // Update cart count
    updateCartCount();
    
    // Update login/logout links
    const loginLinks = document.querySelectorAll('.nav-login-link');
    const signupLinks = document.querySelectorAll('.nav-signup-link');
    const profileLinks = document.querySelectorAll('.nav-profile-link');
    const logoutLinks = document.querySelectorAll('.nav-logout-link');
    const ownerDashboardLinks = document.querySelectorAll('.nav-owner-dashboard-link');
    
    if (user) {
        // User is logged in
        loginLinks.forEach(el => el.style.display = 'none');
        signupLinks.forEach(el => el.style.display = 'none');
        profileLinks.forEach(el => el.style.display = 'inline-block');
        logoutLinks.forEach(el => el.style.display = 'inline-block');
        
        // Show owner dashboard link only for store owners
        if (user.role === 'Store Owner') {
            ownerDashboardLinks.forEach(el => el.style.display = 'inline-block');
        } else {
            ownerDashboardLinks.forEach(el => el.style.display = 'none');
        }
    } else {
        // User is not logged in
        loginLinks.forEach(el => el.style.display = 'inline-block');
        signupLinks.forEach(el => el.style.display = 'inline-block');
        profileLinks.forEach(el => el.style.display = 'none');
        logoutLinks.forEach(el => el.style.display = 'none');
        ownerDashboardLinks.forEach(el => el.style.display = 'none');
    }
}

// ===== INITIALIZATION =====

/**
 * Initialize default data if localStorage is empty
 * This provides sample stores and products for immediate use
 */
function initializeDefaultData() {
    // Only initialize if no custom data exists
    if (getAllStoresFromStorage().length === 0) {
        // Default stores will be loaded from storesCatalog below
        localStorage.setItem('stores', JSON.stringify([]));
    }
    
    if (getAllProductsFromStorage().length === 0) {
        // Default products will be loaded from productsCatalog below
        localStorage.setItem('products', JSON.stringify([]));
    }
    
    if (getUsers().length === 0) {
        // Create a demo store owner and customer
        saveUser({
            name: 'Demo Owner',
            email: 'owner@cartex.com',
            password: 'owner123',
            role: 'Store Owner'
        });
        
        saveUser({
            name: 'Demo Customer',
            email: 'customer@cartex.com',
            password: 'customer123',
            role: 'Customer'
        });
    }
}

// Initialize data on script load
initializeDefaultData();

// ========================================
// PRODUCT & STORE CATALOGS
// ========================================

// Centralized product catalog with popularity and location data
const productsCatalog = [
    { id: 1, name: "Apple", slug: "apple", storeId: "storeA", price: 1.99, image: "assets/images/apple.jpg", category: "Groceries", popularity: 1250, distance: 0.8 },
    { id: 2, name: "Banana", slug: "banana", storeId: "storeA", price: 0.99, image: "assets/images/banana.jpg", category: "Groceries", popularity: 2100, distance: 0.8 },
    { id: 3, name: "Orange", slug: "orange", storeId: "storeA", price: 1.49, image: "assets/images/orange.jpg", category: "Groceries", popularity: 890, distance: 0.8 },
    { id: 4, name: "Laptop", slug: "laptop", storeId: "storeB", price: 899.99, image: "assets/images/laptop.jpg", category: "Electronics", popularity: 3500, distance: 1.2 },
    { id: 5, name: "Keyboard", slug: "keyboard", storeId: "storeB", price: 49.99, image: "assets/images/keyboard.jpg", category: "Electronics", popularity: 1850, distance: 1.2 },
    { id: 6, name: "Mouse", slug: "mouse", storeId: "storeB", price: 24.99, image: "assets/images/mouse.jpg", category: "Electronics", popularity: 1620, distance: 1.2 },
    { id: 7, name: "T-shirt", slug: "tshirt", storeId: "storeC", price: 19.99, image: "assets/images/tshirt.jpg", category: "Fashion", popularity: 2800, distance: 2.5 },
    { id: 8, name: "Jeans", slug: "jeans", storeId: "storeC", price: 59.99, image: "assets/images/jeans.jpg", category: "Fashion", popularity: 1980, distance: 2.5 },
    { id: 9, name: "Shoes", slug: "shoes", storeId: "storeC", price: 79.99, image: "assets/images/shoes.jpg", category: "Fashion", popularity: 3200, distance: 2.5 }
];

// DEPRECATED: Legacy store data object - kept for backward compatibility only
// All new code should use storesCatalog instead
const storesData = {
    storeA: {
        name: "Store A - Fresh Groceries",
        rating: "⭐⭐⭐⭐⭐",
        description: "Fresh fruits and vegetables delivered daily",
        products: productsCatalog.filter(p => p.storeId === "storeA")
    },
    storeB: {
        name: "Store B - Tech Hub",
        rating: "⭐⭐⭐⭐⭐",
        description: "Latest electronics and computer accessories",
        products: productsCatalog.filter(p => p.storeId === "storeB")
    },
    storeC: {
        name: "Store C - Fashion Outlet",
        rating: "⭐⭐⭐⭐",
        description: "Trendy clothing for all occasions",
        products: productsCatalog.filter(p => p.storeId === "storeC")
    }
};

// Stores catalog - SINGLE SOURCE OF TRUTH for all store data
// To add a new store: add an entry here with all required fields
const storesCatalog = [
    {
        id: "storeA",
        name: "Store A - Fresh Groceries",
        shortName: "Fresh Groceries",
        rating: 5,
        ratingStars: "⭐⭐⭐⭐⭐",
        description: "Fresh fruits and vegetables delivered daily",
        category: "Grocery Stores",
        distance: 0.8,
        products: productsCatalog.filter(p => p.storeId === "storeA")
    },
    {
        id: "storeB",
        name: "Store B - Tech Hub",
        shortName: "Tech Hub",
        rating: 5,
        ratingStars: "⭐⭐⭐⭐⭐",
        description: "Latest electronics and computer accessories",
        category: "Electronics Stores",
        distance: 1.2,
        products: productsCatalog.filter(p => p.storeId === "storeB")
    },
    {
        id: "storeC",
        name: "Store C - Fashion Outlet",
        shortName: "Fashion Outlet",
        rating: 4,
        ratingStars: "⭐⭐⭐⭐",
        description: "Trendy clothing for all occasions",
        category: "Fashion Stores",
        distance: 2.5,
        products: productsCatalog.filter(p => p.storeId === "storeC")
    },
    {
        id: "storeD",
        name: "Store D - Home Essentials",
        shortName: "Home Essentials",
        rating: 4,
        ratingStars: "⭐⭐⭐⭐",
        description: "Quality home and kitchen products",
        category: "Home & Kitchen Stores",
        distance: 3.2,
        products: []
    }
];

// Add productsCount to each store automatically (keeps count in sync)
storesCatalog.forEach(store => {
    store.productsCount = store.products.length;
});

// Helper function to get store by ID from catalog
function getStoreById(storeId) {
    return storesCatalog.find(store => store.id === storeId);
}

// Helper function to get store name by ID
function getStoreName(storeId) {
    const store = getStoreById(storeId);
    return store?.name || "Unknown Store";
}

// Helper function to get product by slug
function getProductBySlug(slug) {
    return productsCatalog.find(p => p.slug === slug);
}

// Helper function to get nearby products sorted by popularity
// Filters products within maxDistance (km) and sorts by popularity (highest first)
function getNearbyPopularProducts(maxDistance = 3.0) {
    return productsCatalog
        .filter(product => product.distance <= maxDistance)
        .sort((a, b) => b.popularity - a.popularity);
}

// Helper function to check if product is top selling (popularity > 2000)
function isTopSelling(product) {
    return product.popularity >= 2000;
}

// Helper function to get popularity badge text
function getPopularityBadge(popularity) {
    if (popularity >= 3000) return "🔥 Best Seller";
    if (popularity >= 2000) return "⭐ Top Selling";
    if (popularity >= 1500) return "📈 Popular";
    return "";
}

// Shopping cart array to store added items (now synced with localStorage)
let shoppingCart = [];

// Current category filter (global variable)
let currentCategoryFilter = 'All';

// Current price filter range (global variables)
let currentMinPrice = 0;
let currentMaxPrice = 200000;

// Load cart from localStorage on page load
function loadCartFromStorage() {
    const savedCart = localStorage.getItem('cartexCart');
    if (savedCart) {
        shoppingCart = JSON.parse(savedCart);
    }
    updateCartCount();
}

// Save cart to localStorage
function saveCartToStorage() {
    localStorage.setItem('cartexCart', JSON.stringify(shoppingCart));
    updateCartCount();
}

// Update cart count in navigation bar
function updateCartCount() {
    const cartCountElement = document.getElementById('nav-cart-count');
    if (cartCountElement) {
        const totalItems = shoppingCart.reduce((sum, item) => sum + item.quantity, 0);
        cartCountElement.textContent = totalItems;
        
        if (totalItems > 0) {
            cartCountElement.style.display = 'inline-block';
        } else {
            cartCountElement.style.display = 'none';
        }
    }
}

// Get cart total count
function getCartItemCount() {
    return shoppingCart.reduce((sum, item) => sum + item.quantity, 0);
}

// Get cart total price
function getCartTotal() {
    return shoppingCart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

// Function to display stores on the stores page
// Function to display stores (all or filtered by search)
function displayStores(storesToDisplay = storesCatalog) {
    const storesGrid = document.getElementById('storesGrid');
    if (!storesGrid) return;

    storesGrid.innerHTML = '';

    if (storesToDisplay.length === 0) {
        storesGrid.innerHTML = '<div class="no-results"><p>No stores found. Try a different search term!</p></div>';
        return;
    }

    storesToDisplay.forEach(store => {
        const storeCard = document.createElement('div');
        storeCard.className = 'store-card';
        storeCard.innerHTML = `
            <h3>${store.name}</h3>
            <div class="store-rating">${store.ratingStars} (${store.rating}/5)</div>
            <p class="store-description">${store.description}</p>
            <div class="store-meta">
                <span class="store-category">📦 ${store.category}</span>
                <span class="store-distance">📍 ${store.distance.toFixed(1)} km away</span>
                <span class="store-products">🛍️ ${store.productsCount} products</span>
            </div>
            <button class="btn btn-primary" onclick="viewProducts('${store.id}')">View Products</button>
        `;
        
        storesGrid.appendChild(storeCard);
    });
}

// Function to search stores (now works with filters)
function searchStores() {
    // Simply call the unified filter function which handles search + all filters
    applyAllStoreFilters();
}

// Function to handle search keypress (Enter key)
function handleStoreSearchKeyPress(event) {
    if (event.key === 'Enter') {
        searchStores();
    }
}

// ===== STORE FILTER FUNCTIONALITY =====

// Current filter states for stores page
let currentStoreCategory = 'All';
let currentStoreRating = 0;
let currentMinDistance = 0;
let currentMaxDistance = 20;

// Function to filter stores by category
function filterStoresByCategory(category) {
    currentStoreCategory = category;
    
    // Update active button styling
    document.querySelectorAll('.category-filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Find and activate the clicked button
    const activeBtn = document.querySelector(`.category-filter-btn[data-category="${category}"]`);
    if (activeBtn) {
        activeBtn.classList.add('active');
    }
    
    // Apply all filters
    applyAllStoreFilters();
}

// Function to filter stores by rating
function filterStoresByRating(minRating, event) {
    currentStoreRating = minRating;
    
    // Update active button styling
    const ratingButtons = document.querySelectorAll('.sidebar-section:nth-child(3) .compact-price-btn');
    ratingButtons.forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Find and activate the clicked button
    if (event && event.target) {
        event.target.classList.add('active');
    }
    
    // Apply all filters
    applyAllStoreFilters();
}

// Function to filter stores by distance range
function filterByDistance(minDistance, maxDistance) {
    currentMinDistance = minDistance;
    currentMaxDistance = maxDistance;
    
    // Update the input fields
    const minInput = document.getElementById('min-distance-input');
    const maxInput = document.getElementById('max-distance-input');
    const minSlider = document.getElementById('min-distance-slider');
    const maxSlider = document.getElementById('max-distance-slider');
    
    if (minInput) minInput.value = minDistance;
    if (maxInput) maxInput.value = maxDistance;
    if (minSlider) minSlider.value = minDistance;
    if (maxSlider) maxSlider.value = maxDistance;
    
    // Update visual track
    updateDistanceSliderTrack();
    
    // Apply all filters
    applyAllStoreFilters();
}

// Function to apply quick distance filter buttons
function applyQuickDistanceFilter(minDistance, maxDistance, event) {
    // Update active button state
    const distanceButtons = document.querySelectorAll('.sidebar-section:nth-child(2) .compact-price-btn');
    distanceButtons.forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Find and activate the clicked button
    if (event && event.target) {
        event.target.classList.add('active');
    }
    
    // Apply the distance filter
    filterByDistance(minDistance, maxDistance);
}

// Helper function to update the visual track fill for distance slider
function updateDistanceSliderTrack() {
    const sliderTrack = document.getElementById('distance-slider-track');
    const minSlider = document.getElementById('min-distance-slider');
    const maxSlider = document.getElementById('max-distance-slider');
    
    if (!sliderTrack || !minSlider || !maxSlider) return;
    
    const min = parseFloat(minSlider.min);
    const max = parseFloat(minSlider.max);
    const minVal = parseFloat(minSlider.value);
    const maxVal = parseFloat(maxSlider.value);
    
    // Calculate percentages
    const minPercent = ((minVal - min) / (max - min)) * 100;
    const maxPercent = ((maxVal - min) / (max - min)) * 100;
    
    // Update track gradient to show active range (Black & White Theme)
    sliderTrack.style.background = `linear-gradient(to right, 
        #cccccc 0%, 
        #cccccc ${minPercent}%, 
        #000000 ${minPercent}%, 
        #000000 ${maxPercent}%, 
        #cccccc ${maxPercent}%, 
        #cccccc 100%)`;
}

// Function to apply all store filters together (AND logic)
function applyAllStoreFilters() {
    const searchInput = document.getElementById('searchInput');
    const searchTerm = searchInput ? searchInput.value.trim().toLowerCase() : '';
    
    // Start with all stores
    let filteredStores = storesCatalog;
    
    // Filter by category
    if (currentStoreCategory !== 'All') {
        filteredStores = filteredStores.filter(store => 
            store.category === currentStoreCategory
        );
    }
    
    // Filter by rating
    if (currentStoreRating > 0) {
        filteredStores = filteredStores.filter(store => 
            store.rating >= currentStoreRating
        );
    }
    
    // Filter by distance range
    filteredStores = filteredStores.filter(store => 
        store.distance >= currentMinDistance && store.distance <= currentMaxDistance
    );
    
    // Filter by search term (if any)
    if (searchTerm !== '') {
        filteredStores = filteredStores.filter(store => 
            store.name.toLowerCase().includes(searchTerm) ||
            store.shortName.toLowerCase().includes(searchTerm) ||
            store.category.toLowerCase().includes(searchTerm) ||
            store.description.toLowerCase().includes(searchTerm)
        );
    }
    
    // Display filtered stores
    displayStores(filteredStores);
    
    // Show/hide no results message
    const noResults = document.getElementById('no-stores-results');
    if (noResults) {
        if (filteredStores.length === 0) {
            noResults.style.display = 'block';
        } else {
            noResults.style.display = 'none';
        }
    }
}

// Function to display products for a selected store
function viewProducts(storeId) {
    const store = getStoreById(storeId);
    const productsSection = document.getElementById('productsSection');
    const storeName = document.getElementById('storeName');
    const productsList = document.getElementById('productsList');
    
    if (!store) {
        console.error('Store not found:', storeId);
        return;
    }
    
    if (!productsSection || !storeName || !productsList) return;

    storeName.textContent = store.name;
    productsList.innerHTML = '';

    store.products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <h4>${product.name}</h4>
            <p class="product-price">$${product.price.toFixed(2)}</p>
            <div class="product-actions">
                <a href="product.html?slug=${product.slug}" class="btn btn-primary btn-small">View Product</a>
                <button class="btn btn-secondary btn-small" onclick="addToCart('${store.name}', '${product.name}')">Add to Cart</button>
            </div>
        `;
        productsList.appendChild(productCard);
    });

    productsSection.style.display = 'block';
    productsSection.scrollIntoView({ behavior: 'smooth' });
}

// Function to add item to cart
function addToCart(storeName, productName, productSlug = null) {
    const product = productSlug ? getProductBySlug(productSlug) : productsCatalog.find(p => p.name === productName);
    
    if (!product) {
        console.error('Product not found:', productName);
        return;
    }
    
    const existingItemIndex = shoppingCart.findIndex(item => item.slug === product.slug);
    
    if (existingItemIndex !== -1) {
        shoppingCart[existingItemIndex].quantity += 1;
    } else {
        const cartItem = {
            id: product.id,
            slug: product.slug,
            name: product.name,
            store: storeName,
            storeId: product.storeId,
            price: product.price,
            image: product.image,
            quantity: 1,
            addedAt: new Date().toISOString()
        };
        shoppingCart.push(cartItem);
    }
    
    saveCartToStorage();
    console.log('Cart updated:', shoppingCart);
    showCartNotification();
}

// Function to remove item from cart
function removeFromCart(slug) {
    const index = shoppingCart.findIndex(item => item.slug === slug);
    if (index !== -1) {
        shoppingCart.splice(index, 1);
        saveCartToStorage();
        displayCartItems();
        showCartNotification('Item removed from cart!');
    }
}

// Function to update quantity in cart
function updateCartQuantity(slug, newQuantity) {
    const item = shoppingCart.find(item => item.slug === slug);
    if (item) {
        if (newQuantity <= 0) {
            removeFromCart(slug);
        } else {
            item.quantity = newQuantity;
            saveCartToStorage();
            displayCartItems();
        }
    }
}

// Function to clear entire cart
function clearCart() {
    shoppingCart = [];
    saveCartToStorage();
    displayCartItems();
}

// Function to show cart notification
function showCartNotification(message = 'Item added to cart!') {
    const notification = document.getElementById('cartNotification');
    if (!notification) return;
    
    notification.textContent = message;
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 2000);
}

// Function to display cart items on cart.html page
function displayCartItems() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartEmpty = document.getElementById('cart-empty');
    const cartContent = document.getElementById('cart-content');
    const subtotalElement = document.getElementById('subtotal');
    const totalElement = document.getElementById('total');
    const totalItemsElement = document.getElementById('total-items');
    
    if (!cartItemsContainer) return;
    
    cartItemsContainer.innerHTML = '';
    
    if (shoppingCart.length === 0) {
        if (cartEmpty) cartEmpty.style.display = 'block';
        if (cartContent) cartContent.style.display = 'none';
        return;
    }
    
    if (cartEmpty) cartEmpty.style.display = 'none';
    if (cartContent) cartContent.style.display = 'block';
    
    const subtotal = getCartTotal();
    const shipping = 5.00;
    const total = subtotal + shipping;
    const totalItems = getCartItemCount();
    
    shoppingCart.forEach(item => {
        const cartItemDiv = document.createElement('div');
        cartItemDiv.className = 'cart-item';
        cartItemDiv.innerHTML = `
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-details">
                <h3>${item.name}</h3>
                <p class="cart-item-store">From: ${item.store}</p>
                <p class="cart-item-price">$${item.price.toFixed(2)}</p>
            </div>
            <div class="cart-item-quantity">
                <button class="qty-btn" onclick="updateCartQuantity('${item.slug}', ${item.quantity - 1})">−</button>
                <span class="qty-value">${item.quantity}</span>
                <button class="qty-btn" onclick="updateCartQuantity('${item.slug}', ${item.quantity + 1})">+</button>
            </div>
            <div class="cart-item-subtotal">
                <p>$${(item.price * item.quantity).toFixed(2)}</p>
            </div>
            <div class="cart-item-remove">
                <button class="btn-remove" onclick="removeFromCart('${item.slug}')" title="Remove from cart">✕</button>
            </div>
        `;
        cartItemsContainer.appendChild(cartItemDiv);
    });
    
    if (subtotalElement) subtotalElement.textContent = subtotal.toFixed(2);
    if (totalElement) totalElement.textContent = total.toFixed(2);
    if (totalItemsElement) totalItemsElement.textContent = totalItems;
}

// Function to handle checkout (placeholder)
function handleCheckout() {
    if (shoppingCart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    alert(`Checkout feature coming soon!\n\nYour order:\n${shoppingCart.length} items\nTotal: $${(getCartTotal() + 5.00).toFixed(2)}`);
    
    // In a real app, this would redirect to a checkout page
    // For now, we'll just show a message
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
    
    const matchingProducts = productsCatalog.filter(product => 
        product.name.toLowerCase().includes(searchTerm)
    );
    
    searchResultsList.innerHTML = '';
    
    if (matchingProducts.length === 0) {
        searchResultsTitle.textContent = `No products found for "${searchInput.value}"`;
        searchResults.style.display = 'block';
        if (productsSection) productsSection.style.display = 'none';
    } else {
        searchResultsTitle.textContent = `Search Results for "${searchInput.value}" (${matchingProducts.length} found)`;
        
        matchingProducts.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card search-result-card';
            productCard.innerHTML = `
                <img src="${product.image}" alt="${product.name}" class="product-image">
                <h4>${product.name}</h4>
                <p class="store-info">From: ${getStoreName(product.storeId)}</p>
                <p class="product-price">$${product.price.toFixed(2)}</p>
                <div class="product-actions">
                    <a href="product.html?slug=${product.slug}" class="btn btn-primary btn-small">View Product</a>
                    <button class="btn btn-secondary btn-small" onclick="addToCart('${getStoreName(product.storeId)}', '${product.name}')">Add to Cart</button>
                </div>
            `;
            searchResultsList.appendChild(productCard);
        });
        
        searchResults.style.display = 'block';
        if (productsSection) productsSection.style.display = 'none';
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

// Function to filter products by category
function filterProducts(category) {
    currentCategoryFilter = category;
    
    // Update active filter button (updated class name)
    const filterButtons = document.querySelectorAll('.category-filter-btn');
    filterButtons.forEach(btn => {
        if (btn.getAttribute('data-category') === category) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    // Clear search input when filtering
    const searchInput = document.getElementById('product-search-input');
    if (searchInput) {
        searchInput.value = '';
    }
    
    // Reset display states
    const productsGrid = document.getElementById('products-grid');
    const noResults = document.getElementById('no-results');
    
    if (productsGrid) {
        productsGrid.style.display = 'grid';
        productsGrid.innerHTML = '';
    }
    
    if (noResults) {
        noResults.style.display = 'none';
    }
    
    // Re-display products with new filter (explicitly pass empty string to exit search mode)
    displayAllProducts('');
}

// Function to filter products by price range
function filterByPrice(minPrice, maxPrice) {
    currentMinPrice = minPrice;
    currentMaxPrice = maxPrice;
    
    // Update the input fields
    const minInput = document.getElementById('min-price-input');
    const maxInput = document.getElementById('max-price-input');
    const minSlider = document.getElementById('min-price-slider');
    const maxSlider = document.getElementById('max-price-slider');
    
    if (minInput) minInput.value = minPrice;
    if (maxInput) maxInput.value = maxPrice;
    if (minSlider) minSlider.value = minPrice;
    if (maxSlider) maxSlider.value = maxPrice;
    
    // Update visual track and z-index
    updateSliderTrack();
    updateSliderZIndex();
    
    // Get current search term
    const searchInput = document.getElementById('product-search-input');
    const searchTerm = searchInput ? searchInput.value.trim() : '';
    
    // Re-display products with price filter applied
    displayAllProducts(searchTerm);
}

// Function to apply quick price filter buttons
function applyQuickPriceFilter(minPrice, maxPrice, event) {
    // Update active button state (updated class name)
    const priceButtons = document.querySelectorAll('.compact-price-btn');
    priceButtons.forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Find and activate the clicked button
    if (event && event.target) {
        event.target.classList.add('active');
    }
    
    // Apply the price filter
    filterByPrice(minPrice, maxPrice);
}

// Helper function to update the visual track fill for dual slider
function updateSliderTrack() {
    const sliderTrack = document.getElementById('slider-track');
    const minSlider = document.getElementById('min-price-slider');
    const maxSlider = document.getElementById('max-price-slider');
    
    if (!sliderTrack || !minSlider || !maxSlider) return;
    
    const min = parseInt(minSlider.min);
    const max = parseInt(minSlider.max);
    const minVal = parseInt(minSlider.value);
    const maxVal = parseInt(maxSlider.value);
    
    // Calculate percentages
    const minPercent = ((minVal - min) / (max - min)) * 100;
    const maxPercent = ((maxVal - min) / (max - min)) * 100;
    
    // Update track gradient to show active range (Black & White Theme)
    sliderTrack.style.background = `linear-gradient(to right, 
        #cccccc 0%, 
        #cccccc ${minPercent}%, 
        #000000 ${minPercent}%, 
        #000000 ${maxPercent}%, 
        #cccccc ${maxPercent}%, 
        #cccccc 100%)`;
}

// Helper function to manage z-index for overlapping thumbs
function updateSliderZIndex() {
    const minSlider = document.getElementById('min-price-slider');
    const maxSlider = document.getElementById('max-price-slider');
    
    if (!minSlider || !maxSlider) return;
    
    const minVal = parseInt(minSlider.value);
    const maxVal = parseInt(maxSlider.value);
    const gap = maxVal - minVal;
    
    // When thumbs are close (within 5% of range), bring min slider to front
    if (gap < 10000) {
        minSlider.classList.add('active-thumb');
    } else {
        minSlider.classList.remove('active-thumb');
    }
}

// Function to initialize price filter event listeners
function initializePriceFilter() {
    const minInput = document.getElementById('min-price-input');
    const maxInput = document.getElementById('max-price-input');
    const minSlider = document.getElementById('min-price-slider');
    const maxSlider = document.getElementById('max-price-slider');
    
    if (!minInput || !maxInput || !minSlider || !maxSlider) return;
    
    const step = 100;
    const minLimit = 0;
    const maxLimit = 200000;
    
    // Initialize track fill
    updateSliderTrack();
    updateSliderZIndex();
    
    // Min slider event listener
    minSlider.addEventListener('input', function() {
        let value = parseInt(this.value);
        const maxValue = parseInt(maxSlider.value);
        
        // Constraint: min cannot be greater than max - step
        if (value > maxValue - step) {
            value = maxValue - step;
        }
        
        // Clamp to limits
        if (value < minLimit) value = minLimit;
        
        // Update slider and input
        this.value = value;
        minInput.value = value;
        
        // Update visual track and z-index
        updateSliderTrack();
        updateSliderZIndex();
        
        // Apply filter
        filterByPrice(value, maxValue);
    });
    
    // Max slider event listener
    maxSlider.addEventListener('input', function() {
        let value = parseInt(this.value);
        const minValue = parseInt(minSlider.value);
        
        // Constraint: max cannot be less than min + step
        if (value < minValue + step) {
            value = minValue + step;
        }
        
        // Clamp to limits
        if (value > maxLimit) value = maxLimit;
        
        // Update slider and input
        this.value = value;
        maxInput.value = value;
        
        // Update visual track and z-index
        updateSliderTrack();
        updateSliderZIndex();
        
        // Apply filter
        filterByPrice(minValue, value);
    });
    
    // Min input event listener
    minInput.addEventListener('input', function() {
        let value = parseInt(this.value) || 0;
        const maxValue = parseInt(maxSlider.value);
        
        // Constraint: min cannot be greater than max - step
        if (value > maxValue - step) {
            value = maxValue - step;
        }
        
        // Clamp to limits
        if (value < minLimit) value = minLimit;
        if (value > maxLimit) value = maxLimit;
        
        // Update input and slider
        this.value = value;
        minSlider.value = value;
        
        // Update visual track and z-index
        updateSliderTrack();
        updateSliderZIndex();
        
        // Apply filter
        filterByPrice(value, maxValue);
    });
    
    // Max input event listener
    maxInput.addEventListener('input', function() {
        let value = parseInt(this.value) || 200000;
        const minValue = parseInt(minSlider.value);
        
        // Constraint: max cannot be less than min + step
        if (value < minValue + step) {
            value = minValue + step;
        }
        
        // Clamp to limits
        if (value < minLimit) value = minLimit;
        if (value > maxLimit) value = maxLimit;
        
        // Update input and slider
        this.value = value;
        maxSlider.value = value;
        
        // Update visual track and z-index
        updateSliderTrack();
        updateSliderZIndex();
        
        // Apply filter
        filterByPrice(minValue, value);
    });
    
    // Also update track when using quick filter buttons
    setTimeout(() => {
        updateSliderTrack();
        updateSliderZIndex();
    }, 100);
}

// Function to initialize distance filter event listeners (for Stores page)
function initializeDistanceFilter() {
    const minInput = document.getElementById('min-distance-input');
    const maxInput = document.getElementById('max-distance-input');
    const minSlider = document.getElementById('min-distance-slider');
    const maxSlider = document.getElementById('max-distance-slider');
    
    if (!minInput || !maxInput || !minSlider || !maxSlider) return;
    
    const step = 0.5;
    const minLimit = 0;
    const maxLimit = 20;
    
    // Initialize track fill
    updateDistanceSliderTrack();
    
    // Min slider event listener
    minSlider.addEventListener('input', function() {
        let value = parseFloat(this.value);
        const maxValue = parseFloat(maxSlider.value);
        
        // Constraint: min cannot be greater than max - step
        if (value > maxValue - step) {
            value = maxValue - step;
        }
        
        // Clamp to limits
        if (value < minLimit) value = minLimit;
        
        // Update slider and input
        this.value = value;
        minInput.value = value;
        
        // Update visual track
        updateDistanceSliderTrack();
        
        // Apply filter
        filterByDistance(value, maxValue);
    });
    
    // Max slider event listener
    maxSlider.addEventListener('input', function() {
        let value = parseFloat(this.value);
        const minValue = parseFloat(minSlider.value);
        
        // Constraint: max cannot be less than min + step
        if (value < minValue + step) {
            value = minValue + step;
        }
        
        // Clamp to limits
        if (value > maxLimit) value = maxLimit;
        
        // Update slider and input
        this.value = value;
        maxInput.value = value;
        
        // Update visual track
        updateDistanceSliderTrack();
        
        // Apply filter
        filterByDistance(minValue, value);
    });
    
    // Min input event listener
    minInput.addEventListener('input', function() {
        let value = parseFloat(this.value) || 0;
        const maxValue = parseFloat(maxSlider.value);
        
        // Constraint: min cannot be greater than max - step
        if (value > maxValue - step) {
            value = maxValue - step;
        }
        
        // Clamp to limits
        if (value < minLimit) value = minLimit;
        if (value > maxLimit) value = maxLimit;
        
        // Update input and slider
        this.value = value;
        minSlider.value = value;
        
        // Update visual track
        updateDistanceSliderTrack();
        
        // Apply filter
        filterByDistance(value, maxValue);
    });
    
    // Max input event listener
    maxInput.addEventListener('input', function() {
        let value = parseFloat(this.value) || 20;
        const minValue = parseFloat(minSlider.value);
        
        // Constraint: max cannot be less than min + step
        if (value < minValue + step) {
            value = minValue + step;
        }
        
        // Clamp to limits
        if (value < minLimit) value = minLimit;
        if (value > maxLimit) value = maxLimit;
        
        // Update input and slider
        this.value = value;
        maxSlider.value = value;
        
        // Update visual track
        updateDistanceSliderTrack();
        
        // Apply filter
        filterByDistance(minValue, value);
    });
    
    // Initialize track
    setTimeout(() => {
        updateDistanceSliderTrack();
    }, 100);
}

// Function to display all products on the products page
function displayAllProducts(searchTerm = '') {
    const productsGrid = document.getElementById('products-grid');
    const noResults = document.getElementById('no-results');
    const subtitle = document.getElementById('products-subtitle');
    
    if (!productsGrid) return;
    
    productsGrid.innerHTML = '';
    
    let productsToDisplay;
    
    if (searchTerm) {
        // Search mode: filter by search term and price range
        productsToDisplay = productsCatalog.filter(product => 
            product.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
            product.price >= currentMinPrice &&
            product.price <= currentMaxPrice
        );
        
        if (subtitle) {
            subtitle.textContent = `Search results for "${searchTerm}" (${productsToDisplay.length} found)`;
        }
    } else {
        // Normal mode: apply category filter, price filter, and show nearby products sorted by popularity
        let filteredProducts = getNearbyPopularProducts();
        
        // Apply category filter
        if (currentCategoryFilter !== 'All') {
            filteredProducts = filteredProducts.filter(product => 
                product.category === currentCategoryFilter
            );
        }
        
        // Apply price filter
        filteredProducts = filteredProducts.filter(product => 
            product.price >= currentMinPrice &&
            product.price <= currentMaxPrice
        );
        
        productsToDisplay = filteredProducts;
        
        if (subtitle) {
            const categoryText = currentCategoryFilter === 'All' 
                ? 'all categories' 
                : currentCategoryFilter;
            subtitle.textContent = `Showing ${productsToDisplay.length} products in ${categoryText}, sorted by popularity`;
        }
    }
    
    if (productsToDisplay.length === 0) {
        productsGrid.style.display = 'none';
        if (noResults) noResults.style.display = 'block';
        return;
    }
    
    if (noResults) noResults.style.display = 'none';
    productsGrid.style.display = 'grid';
    
    productsToDisplay.forEach(product => {
        const popularityBadge = getPopularityBadge(product.popularity);
        const badgeHTML = popularityBadge ? `<span class="popularity-badge">${popularityBadge}</span>` : '';
        
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            ${badgeHTML}
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <h4>${product.name}</h4>
            <p class="store-info">From: ${getStoreName(product.storeId)}</p>
            <p class="distance-info">📍 ${product.distance.toFixed(1)} km away</p>
            <p class="product-price">$${product.price.toFixed(2)}</p>
            <div class="product-actions">
                <a href="product.html?slug=${product.slug}" class="btn btn-primary btn-small">View Product</a>
                <button class="btn btn-secondary btn-small" onclick="addToCart('${getStoreName(product.storeId)}', '${product.name}')">Add to Cart</button>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
}

// Function to handle products page search
function searchProductsPage() {
    const searchInput = document.getElementById('product-search-input');
    if (!searchInput) return;
    
    const searchTerm = searchInput.value.trim();
    
    // Call displayAllProducts with search term (no redirect needed)
    displayAllProducts(searchTerm);
}

// Function to redirect home page search to products page
function redirectToProductsPage() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;
    
    const searchTerm = searchInput.value.trim();
    
    if (searchTerm) {
        window.location.href = `products.html?search=${encodeURIComponent(searchTerm)}`;
    }
}

// ===== HOME PAGE FUNCTIONS =====

// Function to calculate total popularity for a store (sum of all its products' popularity)
function calculateStorePopularity(store) {
    return store.products.reduce((total, product) => total + product.popularity, 0);
}

// Function to display top selling stores on home page
function displayTopStoresHome(limit = 5) {
    const topStoresGrid = document.getElementById('topStoresGrid');
    if (!topStoresGrid) return;
    
    // Calculate total popularity for each store and sort by it
    const storesWithPopularity = storesCatalog.map(store => ({
        ...store,
        totalPopularity: calculateStorePopularity(store)
    }));
    
    // Sort by total popularity (highest first) and get top stores
    const topStores = storesWithPopularity
        .sort((a, b) => b.totalPopularity - a.totalPopularity)
        .slice(0, limit);
    
    // Clear the grid
    topStoresGrid.innerHTML = '';
    
    // Display each store
    topStores.forEach(store => {
        const storeCard = document.createElement('div');
        storeCard.className = 'store-card-home';
        storeCard.innerHTML = `
            <div class="store-image-placeholder">
                <span class="store-icon">${store.category === 'Groceries' ? '🥗' : store.category === 'Electronics' ? '💻' : '👕'}</span>
            </div>
            <div class="store-card-content">
                <h3>${store.shortName}</h3>
                <p class="store-rating">${store.ratingStars} (${store.rating}/5)</p>
                <p class="store-distance">📍 ${store.distance.toFixed(1)} km away</p>
                <p class="store-category">${store.category}</p>
            </div>
            <button class="btn btn-primary btn-small" onclick="window.location.href='products.html?store=${store.id}'">
                View Products
            </button>
        `;
        topStoresGrid.appendChild(storeCard);
    });
}

// Function to display top selling products on home page
function displayTopProductsHome(limit = 10, maxDistance = 5.0) {
    const topProductsGrid = document.getElementById('topProductsGrid');
    if (!topProductsGrid) return;
    
    // Get nearby products and sort by popularity (highest first)
    const topProducts = productsCatalog
        .filter(product => product.distance <= maxDistance)
        .sort((a, b) => b.popularity - a.popularity)
        .slice(0, limit);
    
    // Clear the grid
    topProductsGrid.innerHTML = '';
    
    // Display each product
    topProducts.forEach(product => {
        const popularityBadge = getPopularityBadge(product.popularity);
        const badgeHTML = popularityBadge ? `<span class="popularity-badge">${popularityBadge}</span>` : '';
        
        const productCard = document.createElement('div');
        productCard.className = 'product-card-home';
        productCard.innerHTML = `
            ${badgeHTML}
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <h4>${product.name}</h4>
            <p class="store-info">From: ${getStoreName(product.storeId)}</p>
            <p class="product-price">$${product.price.toFixed(2)}</p>
            <p class="sold-count">Sold: ${product.popularity.toLocaleString()}</p>
            <div class="product-actions-home">
                <a href="product.html?slug=${product.slug}" class="btn btn-primary btn-small">View</a>
                <button class="btn btn-secondary btn-small" onclick="addToCart('${getStoreName(product.storeId)}', '${product.name}')">Add to Cart</button>
            </div>
        `;
        topProductsGrid.appendChild(productCard);
    });
}

// Initialize the page based on current HTML file
document.addEventListener('DOMContentLoaded', function() {
    // Load cart from localStorage on every page
    loadCartFromStorage();
    
    // Home page initialization - display top stores and products
    if (document.getElementById('topStoresGrid') && document.getElementById('topProductsGrid')) {
        displayTopStoresHome(5);  // Show top 5 stores
        displayTopProductsHome(9); // Show top 9 products (looks good in 3-column grid)
    }
    
    if (document.getElementById('storesGrid')) {
        initializeDistanceFilter();
        displayStores();
    }
    
    // Products page initialization
    if (document.getElementById('products-grid')) {
        const urlParams = new URLSearchParams(window.location.search);
        const searchTerm = urlParams.get('search');
        
        // Initialize price filter before displaying products
        initializePriceFilter();
        
        displayAllProducts(searchTerm || '');
        
        const searchBtn = document.getElementById('product-search-btn');
        const searchInput = document.getElementById('product-search-input');
        
        if (searchBtn) {
            searchBtn.addEventListener('click', searchProductsPage);
        }
        
        if (searchInput) {
            searchInput.addEventListener('keypress', function(event) {
                if (event.key === 'Enter') {
                    searchProductsPage();
                }
            });
            
            if (searchTerm) {
                searchInput.value = searchTerm;
            }
        }
    }
    
    // Cart page initialization
    if (document.getElementById('cart-items')) {
        displayCartItems();
    }
});
