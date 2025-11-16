# Cartex E-Commerce Website

## Overview
Cartex is a multi-page e-commerce website designed to provide a comprehensive online shopping experience. It enables customers to search and browse products, view details, and manage a shopping cart. The platform supports multiple stores and features dynamic product listings, including popularity and proximity indicators. The business vision is to create an accessible and feature-rich e-commerce demonstration, showcasing modern web development practices without relying on frameworks.

## User Preferences
- Prefers beginner-friendly, well-commented code
- Wants clean, simple layouts with centered content
- Uses vanilla HTML, CSS, and JavaScript (no frameworks)
- Needs fully functional website ready to run immediately

## System Architecture
Cartex is built as a static, client-side only website using Vanilla HTML5, CSS3, and JavaScript.

**UI/UX Decisions:**
- **Shiny Black & White Theme:** Clean, modern design with glossy black gradients, white backgrounds, and high contrast.
- **Products and Stores pages feature left sidebar layout** with filters on the left and content grid on the right.
- **250px sticky sidebar** on both Products and Stores pages containing all filters (category, price/distance, and rating).
- **Consistent filter design:** Both pages share the same sidebar styling, button design, and dual-handle slider components.
- **Black gradient buttons:** All buttons use shiny black gradients (linear-gradient from #000000 to #3a3a3a) with white text and smooth hover effects.
- **Search icon positioning:** Magnifying glass icon appears on the LEFT side of search button text across all pages.
- **Dual-handle sliders:** Use black gradient tracks with light grey inactive portions for price and distance filtering.
- Responsive design implemented with CSS Grid and Flexbox for optimal viewing across devices.
- **Sidebar stacks above content on mobile devices** (<768px) for seamless mobile experience.
- **Navigation bar:** Black background with white text, active page shown with white button style.
- **Cards:** White backgrounds with subtle grey borders (#dcdcdc), black text, and smooth box-shadow effects.
- Product cards display images, names, store info, prices, popularity badges (red/pink gradients), and distance.
- Store cards display name, rating (yellow stars), description, category, distance, and product count.
- **Color exceptions:** Only yellow star ratings and red/pink popularity badges retain their original colors for visual emphasis.

**Technical Implementations & Feature Specifications:**
- **Multi-page Structure:** Includes Home, Stores, Products, Product Detail, Cart, Sign-Up, Login, Profile, Owner Dashboard, Add Store, and Add Product pages.
- **Centralized Data Catalogs:** 
    - **productsCatalog:** Single array containing all product data with categories, sales (popularity), and distance
    - **storesCatalog:** Single source of truth for all store data (id, name, rating, description, category, distance, products)
    - Automatic product count calculation to keep store metadata in sync
- **Home Page:**
    - **Top Selling Stores Near You:** Displays top 5 stores sorted by total popularity (sum of all products' popularity)
    - **Top Selling Products:** Shows top 9 products sorted by individual popularity
    - **Store Cards:** Display store icon, name, rating, distance, category, and "View Products" button
    - **Product Cards:** Display product image, name, store, price, sold count, and action buttons (View/Add to Cart)
    - **Responsive Grid Layout:** Automatically adjusts from multi-column to single-column on mobile devices
    - **Hover Effects:** Cards elevate on hover for better user interaction feedback
- **Dynamic Product Display:** Products are dynamically rendered with images, prices, popularity badges (e.g., "🔥 Best Seller"), and distance information (e.g., "📍 1.2 km away").
- **Stores Page:**
    - **Left Filter Sidebar (250px):** Sticky sidebar matching Products page design with three filter sections
        - **Category Filter:** All Stores, Electronics Stores, Grocery Stores, Clothing Stores, Home & Kitchen, Fashion Stores
        - **Distance Filter:** Dual-handle range slider (0-50 km) with:
            - **Geolocation-Based:** Distances calculated dynamically using customer's location and Haversine formula
            - **MIN/MAX input boxes** for precise manual entry, synced bidirectionally with sliders
            - **Visual track gradient** dynamically updates to show active distance range
            - **Quick filter buttons** (Within 5 km, Within 10 km, Within 20 km, Above 20 km, All Distances)
            - **Constraint enforcement:** Min value never exceeds Max - 0.5 km
            - **Touch-friendly:** Works on desktop and mobile devices
        - **Rating Filter:** 4★ & Above, 3★ & Above, 2★ & Above, All Ratings
    - **Store Search:** Dedicated search bar that filters stores by name, category, or description
    - **Combined Filtering (AND logic):** All filters work together (category + rating + distance range + search)
    - **Store Cards:** Display store name, rating, description, category, distance, and product count
    - **Real-time Filtering:** All filters update instantly with active button styling (black gradient for active)
    - **View Products Button:** Links to each store's product catalog
    - **Responsive Layout:** Sidebar stacks above stores on mobile devices (<768px)
    - **No Results Message:** Shows helpful message when no stores match the filters
    - **Design Consistency:** Uses same .filters-sidebar and .products-layout classes as Products page
- **Search & Filtering:**
    - **Product Search:** Global search functionality on the Home and Products pages
    - **Store Search:** Dedicated store search on the Stores page
    - **Category Filtering:** On the Products page, allowing filtering by "All," "Electronics," "Groceries," and "Fashion."
    - **Price Filtering:** On the Products page, with a **dual-handle range slider** (Rs. 0-200,000):
        - **Two independent slider handles** (MIN and MAX) with constraint logic preventing overlap
        - **Visual track gradient** dynamically updates to show active price range
        - **Number inputs** for precise manual entry, synced bidirectionally with sliders
        - **Quick filter buttons** (Under 2K, 2K-10K, 10K-50K, Above 50K, All Prices)
        - **Constraint enforcement:** Min value never exceeds Max - 100, Max value never goes below Min + 100
        - **Z-index management:** Brings min slider to front when thumbs are close for better accessibility
        - **Touch-friendly:** 20px thumbs with grab cursor, works on desktop (Chrome, Edge, Firefox) and mobile devices
        - **Real-time filtering:** Product display updates instantly as slider values change
    - **Popularity & Proximity Filtering:** Products on the `products.html` page are sorted by sales popularity and filtered by distance (defaulting to 3km).
- **Shopping Cart System:**
    - Fully functional cart on `cart.html` with add/remove, quantity adjustments, and real-time total calculation (subtotal, shipping, total).
    - Cart persistence across sessions using `localStorage`.
    - Dynamic cart item count badge in the navigation bar.
- **Product Detail Pages:** Dynamically generated via URL query parameters (e.g., `product.html?slug=apple`), displaying detailed information, popularity, and sales count.
- **User Authentication System:**
    - **Login Page (`login.html`):** Email/password authentication with demo accounts pre-seeded
        - Demo Customer: customer@cartex.com / customer123
        - Demo Store Owner: owner@cartex.com / owner123
        - Client-side validation and error handling
        - Auto-redirect after successful login
    - **Sign-Up Page (`signup.html`):** Enhanced with role selector (Customer vs Store Owner)
        - Tab-based interface for role selection
        - Auto-login after registration with role-based redirect
        - Customers → Home page, Store Owners → Owner Dashboard
    - **Profile Page (`profile.html`):** User account management
        - View and edit profile information (name, email, phone, address)
        - Logout functionality
        - Accessible to all authenticated users
    - **Owner Dashboard (`owner-dashboard.html`):** Store owner control panel
        - **Access Control:** Restricted to Store Owner role only via `requireStoreOwner()`
        - **Quick Stats:** Total stores and products owned
        - **Store Management:** View all owned stores with product counts
        - **Quick Actions:** Add Store and Add Product buttons
        - Real-time updates from localStorage
    - **Add Store Page (`add-store.html`):** Store creation form for owners
        - **Security:** Role verification and owner-only access control
        - Create new stores with name, category, description, and location
        - **Interactive Map Location Picker:** Leaflet.js map with OpenStreetMap tiles
            - Click map to drop pin at store location
            - Draggable marker to fine-tune position
            - Map centers on store owner's detected location (or NYC fallback)
            - Real-time coordinate display shows selected latitude/longitude
            - Error handling for Leaflet load failures with clear user feedback
            - No manual coordinate entry required
        - **Drag-and-Drop Image Upload:** 800KB file size limit with Base64 conversion and localStorage quota protection
        - Automatic ID generation and rating initialization (starts at 0, updated by customer reviews only)
        - Success/error messaging with form reset
    - **Add Product Page (`add-product.html`):** Product creation form for owners
        - **Security:** Role verification + store ownership validation
        - **Ownership Enforcement:** Only shows owner's stores in dropdown, validates storeId before submission
        - Add products to owned stores with name, category, price, stock, image, description, and sales data
        - Automatic ID generation and catalog updates
        - Prevents privilege escalation and unauthorized product creation
    - **Dynamic Navigation Bar:** Context-aware authentication links on all pages
        - **Not Logged In:** Shows "Login" and "Sign Up" buttons
        - **Logged In (Customer):** Shows "Profile", "Cart", and "Logout"
        - **Logged In (Store Owner):** Shows "Owner Dashboard", "Profile", and "Logout"
        - Real-time cart count badge updates
        - Consistent across all pages (index, stores, products, cart, profile, dashboard)
    - **Session Management:** Tracks current user in localStorage with role-based access
    - **Security Features:**
        - Page-level access control via `requireStoreOwner()` for owner-only pages
        - Role verification in form submission handlers
        - Store ownership validation preventing cross-tenant product creation
        - Automatic redirects for unauthorized access attempts
    - **Data Persistence:** Users, stores, and products stored in localStorage with automatic catalog sync
- **Geolocation & Distance Calculation:**
    - **Browser Geolocation API:** Fetches customer's current location using navigator.geolocation
    - **Haversine Formula:** Calculates accurate distances between customer and stores in kilometers
    - **30-Minute Location Caching:** Customer location cached in localStorage to reduce API calls
    - **Graceful Fallback:** If geolocation denied/unavailable, defaults to NYC coordinates (40.7128, -74.0060)
    - **Dynamic Distance:** Store distances NOT stored in database; calculated real-time based on customer location
    - **Legacy Store Support:** Old stores without lat/lon default to 5.0 km distance
    - **Functions:**
        - `getCustomerLocation(callback)` - Fetches/caches customer location
        - `getDistance(lat1, lon1, lat2, lon2)` - Haversine formula implementation
        - `calculateStoreDistances(customerLocation)` - Maps all stores with calculated distances

**System Design Choices:**
- **Client-Side Only:** No backend or database; all data and logic reside in the browser.
- **Static Website:** Hosted via a simple HTTP server (e.g., Python's `http.server`).
- **Data Persistence:** `localStorage` is used for shopping cart, user accounts, stores, and products.
- **Role-Based Access Control:** Customer and Store Owner roles with page-level and feature-level restrictions.
- **Responsive Design:** Core to the UI/UX, ensuring adaptability across various screen sizes.
- **Security Model:** Client-side authentication with role verification, ownership validation, and access control checks to prevent unauthorized actions.

## External Dependencies
- **Leaflet.js (v1.9.4):** Interactive map library for store location selection
  - Loaded via CDN with integrity hashes for security
  - Uses free OpenStreetMap tiles (no API key required)
  - Only loaded on add-store.html page
  - Graceful error handling if CDN fails to load

All other functionality is built entirely with Vanilla HTML, CSS, and JavaScript.