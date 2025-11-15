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
- **Multi-page Structure:** Includes Home, Stores, Products, Product Detail, Cart, and Sign-Up pages.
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
        - **Distance Filter:** Dual-handle range slider (0-20 km) with:
            - **MIN/MAX input boxes** for precise manual entry, synced bidirectionally with sliders
            - **Visual track gradient** dynamically updates to show active distance range
            - **Quick filter buttons** (Within 1 km, Within 5 km, Within 10 km, Above 10 km, All Distances)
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
- **Sign-Up Forms:** Dual forms for customers and store owners with tab switching and client-side validation (no backend persistence).

**System Design Choices:**
- **Client-Side Only:** No backend or database; all data and logic reside in the browser.
- **Static Website:** Hosted via a simple HTTP server (e.g., Python's `http.server`).
- **Data Persistence:** `localStorage` is used for the shopping cart.
- **Responsive Design:** Core to the UI/UX, ensuring adaptability across various screen sizes.

## External Dependencies
None. The project is built entirely with Vanilla HTML, CSS, and JavaScript, demonstrating a zero-dependency approach to web development.