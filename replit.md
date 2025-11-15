# Cartex E-Commerce Website

## Overview
Cartex is a comprehensive multi-page e-commerce website that allows customers to search for products, browse stores, view individual product details, and add items to their shopping cart. The website includes product images, pricing, and dedicated product pages.

**Technology Stack:** Vanilla HTML5, CSS3, and JavaScript (no frameworks)

## Current State
The website is fully functional with multiple pages:
- Home page with product search (redirects to Products page)
- Stores page displaying high-rated stores with product listings
- **Products page showing all products from all stores**
- Individual product detail pages for all 9 products
- Sign-up page with dual forms for customers and store owners

## Project Structure

```
/
├── index.html          # Home page with search and features
├── stores.html         # Store listings and product display
├── products.html       # All products page with search filtering
├── product.html        # Dynamic product detail page (query parameter based)
├── signup.html         # Sign-up forms for customers and store owners
├── style.css           # Global styling and responsive design
├── script.js           # Centralized product catalog and functionality
├── assets/
│   └── images/         # Product images (9 stock photos)
│       ├── apple.jpg
│       ├── banana.jpg
│       ├── orange.jpg
│       ├── laptop.jpg
│       ├── keyboard.jpg
│       ├── mouse.jpg
│       ├── tshirt.jpg
│       ├── jeans.jpg
│       └── shoes.jpg
└── replit.md           # This documentation file
```

## Recent Changes

### November 15, 2025
- **Added Category Filter System to Products Page**
  - Added filter bar with four category buttons: All, Electronics, Groceries, Fashion
  - Filter buttons display above product grid on products.html
  - Active filter button highlighted with blue background (#3498db)
  - Category filtering works seamlessly with search functionality
  - Unified rendering path through displayAllProducts() for consistent behavior
  - Subtitle updates dynamically to show current category filter
  - Filter resets search input when switching categories
  - Smooth transitions between search and filter modes without page reloads
  - filterProducts() function manages category state and triggers re-rendering
  - currentCategoryFilter variable tracks active category across operations
- **Added Shopping Cart Feature**
  - Created new cart.html page with full cart management
  - Added Cart link to navigation bar on all pages with dynamic item count badge
  - Implemented localStorage for cart persistence across sessions
  - Cart displays product image, name, store, price, and quantity controls
  - Add/remove items with quantity adjustment (+ and - buttons)
  - Real-time cart total calculation with subtotal, shipping ($5), and total
  - Empty cart state with "Browse Products" button
  - Checkout button placeholder for future payment integration
  - Cart count badge (red badge) updates automatically across all pages
  - Responsive design for mobile and desktop
- **Implemented "Most Selling Products Near You" feature**
  - Added popularity scores (sales count) to all products
  - Added location data (distance in km) to all products
  - Products sorted by popularity (highest selling first)
  - Products filtered by proximity (within 3 km by default)
  - Popularity badges: "🔥 Best Seller" (3000+ sales), "⭐ Top Selling" (2000+), "📈 Popular" (1500+)
  - Distance display on each product card (e.g., "📍 1.2 km away")
- **Updated Products page** (products.html)
  - Changed title to "Most Selling Products Near You"
  - Shows products sorted by popularity and filtered by distance
  - Displays popularity badges on product cards
  - Shows distance information for each product
- **Updated Product Detail page** (product.html)
  - Shows popularity badge at the top
  - Displays total sales count (e.g., "👥 3,500 sales")
  - Shows distance from customer location
- **Added dedicated Products page** (products.html)
- Added "Products" link to navigation on all pages
- **Made navigation bar compact and professional** across all pages
  - Reduced navbar padding from 1rem to 0.6rem
  - Reduced brand font size from 1.5rem to 1.2rem
  - Reduced nav link font size to 0.9rem with compact padding
  - Mobile-responsive navbar that stays horizontal
- Updated home page search to redirect to Products page
- Implemented search filtering on Products page via query parameters
- Each product shows image, name, store, price, View Product and Add to Cart buttons
- Search functionality: products.html?search=query for filtered results

### November 14, 2025
- Created complete multi-page website structure
- **Implemented centralized product catalog** with prices, images, and slugs
- **Added product images** for all 9 products (stock photos)
- **Created dynamic product detail pages** (product.html with query parameters)
- **Added search functionality on home page** with image results
- Updated stores page to display product images and prices
- Added "View Product" buttons linking to individual product pages
- Implemented three stores with full product data:
  - Store A - Fresh Groceries (Apple $1.99, Banana $0.99, Orange $1.49)
  - Store B - Tech Hub (Laptop $899.99, Keyboard $49.99, Mouse $24.99)
  - Store C - Fashion Outlet (T-shirt $19.99, Jeans $59.99, Shoes $79.99)
- Enhanced product cards with images, prices, and action buttons
- Created shopping cart system with add-to-cart feature
- Implemented dual sign-up forms with tab switching
- Styled website with clean, centered layout and responsive design
- Set up Python HTTP server workflow on port 5000

## Features

### Home Page (index.html)
- Welcome heading and intro text
- **Product search bar** - Redirects to Products page with search results
- Navigation bar linking to all pages (Home, Stores, Products, **Cart**, Sign Up)
- **Cart badge** in navigation shows item count with red badge
- Three feature cards highlighting website benefits
- Call-to-action button to browse stores

### Products Page (products.html) - "Most Selling Products Near You"
- **Category filtering** - Filter bar with four category buttons (All, Electronics, Groceries, Fashion)
  - Active filter highlighted with blue background
  - Integrates seamlessly with search functionality
  - Smooth transitions without page reloads
  - Subtitle updates dynamically to show current category
- **Popularity-based sorting** - Products sorted by sales count (highest first)
- **Location filtering** - Shows products within 3 km of customer
- **Popularity badges** displayed on product cards:
  - 🔥 Best Seller (3000+ sales)
  - ⭐ Top Selling (2000+ sales)
  - 📈 Popular (1500+ sales)
- **Distance display** - Shows how far each product is (e.g., "📍 1.2 km away")
- **Product search with filtering** - Search by product name
- Each product card displays:
  - Product image
  - Product name
  - Store name (e.g., "From: Store A - Fresh Groceries")
  - Distance from customer
  - Price
  - Popularity badge (if applicable)
  - "View Product" button - Links to detailed product page
  - "Add to Cart" button - Adds item to cart
- **URL-based filtering** - products.html?search=apple shows filtered results
- **No results message** when search finds no matches
- Responsive grid layout for all screen sizes

### Cart Page (cart.html) - NEW!
- **Full shopping cart management** with localStorage persistence
- **Empty cart state** - Shows message and "Browse Products" button when cart is empty
- **Cart items display** - Shows all added products with:
  - Product image (100x100px)
  - Product name and store name
  - Unit price in green
  - Quantity controls (+ and - buttons)
  - Item subtotal
  - Remove button (✕) to delete item
- **Order summary** - Sticky sidebar showing:
  - Subtotal (sum of all items)
  - Shipping cost ($5.00)
  - Total price (highlighted in green)
  - Item count display
- **Checkout button** - Placeholder for future payment integration
- **Continue Shopping button** - Returns to products page
- **Real-time updates** - Cart totals recalculate automatically
- **Responsive design** - Stacks vertically on mobile devices
- **Cart persists** - Items saved in localStorage across page refreshes

### Stores Page (stores.html)
- **Product search bar** - Search across all stores by product name
- Displays three high-rated stores with ratings and descriptions
- "View Products" button for each store
- **Dynamic product cards with images** - Shows product image, name, price
- **"View Product" and "Add to Cart" buttons** for each product
- **Search results with images** - Shows matching products with store information
- Add to Cart functionality with visual feedback
- Cart notification popup
- Enter key support for quick search

### Product Detail Pages (product.html)
- **Dynamic template** using query parameters (e.g., product.html?slug=apple)
- **Popularity badge** at the top (e.g., "🔥 Best Seller")
- **Large product image** display
- Product name, store name, and price
- **Distance information** - Shows how far the product is
- **Sales count display** - Shows total sales (e.g., "👥 3,500 sales")
- **Product description** tailored to each item
- "Add to Cart" and "Browse More Products" buttons
- Responsive layout for mobile devices
- Error handling for invalid product slugs

### Sign-Up Page (signup.html)
- Tab switching between Customer and Store Owner forms
- Form fields: Name, Email, Password
- Additional Store Name field for store owners
- Form validation and success message display
- No backend database (demonstration only)

### Styling (style.css)
- Clean, modern design with blue color scheme
- Centered content with maximum width container
- Responsive grid layouts for stores and products
- Hover effects on buttons and cards
- Mobile-responsive design with media queries
- Professional navigation bar with active state

### JavaScript Functionality (script.js)
- **Centralized product catalog** - Single source of truth for all products
- Product data includes: id, name, slug, storeId, price, image path, **category, popularity (sales), distance (km)**
- Helper functions:
  - getStoreName() - Get store name by ID
  - getProductBySlug() - Find product by slug
  - **getNearbyPopularProducts()** - Filter products by distance and sort by popularity
  - **getPopularityBadge()** - Get badge text based on sales count
  - **isTopSelling()** - Check if product has 2000+ sales
- **Shopping cart management with localStorage**:
  - **loadCartFromStorage()** - Loads cart from localStorage on page load
  - **saveCartToStorage()** - Saves cart to localStorage after changes
  - **updateCartCount()** - Updates cart badge count in navigation
  - **addToCart()** - Adds products to cart with quantity support
  - **removeFromCart()** - Removes items from cart
  - **updateCartQuantity()** - Increases/decreases item quantity
  - **clearCart()** - Empties entire cart
  - **displayCartItems()** - Renders cart items on cart.html
  - **getCartTotal()** - Calculates total price
  - **handleCheckout()** - Placeholder for future checkout
- Store data management with filtered product arrays
- **Dynamic product display** with images, prices, popularity badges, distance info, and action buttons
- **Popularity-based sorting** - Products sorted by sales count (highest first)
- **Location filtering** - Shows products within 3 km by default
- **Product search across all stores** - Case-insensitive matching
- **Search results display** - Shows images, prices, store info, and action buttons
- Tab switching for sign-up forms
- Form submission handling with console logging
- Visual notifications for user actions
- Enter key handling for search input
- DOMContentLoaded initialization with cart loading
- Product detail page rendering with query parameter parsing

## How to Use

### Browsing Stores
1. Navigate to the "Stores" page from the navigation menu
2. Click "View Products" on any store
3. Products will display below the store cards
4. Click "Add to Cart" to add items to your shopping cart
5. A notification will appear confirming the item was added

### Signing Up
1. Navigate to the "Sign Up" page
2. Choose either "Customer Sign Up" or "Store Owner Sign Up"
3. Fill in the required fields
4. Click "Sign Up" to submit the form
5. A success message will appear (data logged to console)

## User Preferences
- Prefers beginner-friendly, well-commented code
- Wants clean, simple layouts with centered content
- Uses vanilla HTML, CSS, and JavaScript (no frameworks)
- Needs fully functional website ready to run immediately

## Architecture Notes
- Static website using Python's built-in HTTP server
- Client-side only (no backend or database)
- Shopping cart stored in JavaScript array (session-based)
- Form data logged to browser console for demonstration
- Multi-page navigation using standard HTML links
- Responsive design using CSS Grid and Flexbox

## Development Workflow
- Web server runs on port 5000 using Python HTTP server
- Server command: `python -m http.server 5000`
- Access website through Replit webview
- Changes to HTML/CSS/JS are reflected on page refresh

## Future Enhancement Ideas
- Add shopping cart page to view all added items
- Implement local storage to persist cart between sessions
- Add product prices and total cost calculation
- Create checkout functionality with order summary
- Add product images to enhance visual appeal
- Implement search and filter for products
- Add user authentication with session management
- Create admin dashboard for store owners
