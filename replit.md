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
- Clean, modern design with a blue color scheme and centered content.
- **Products page features left sidebar layout** with filters on the left and products grid on the right.
- **250px sticky sidebar** on Products page containing all filters (category and price).
- Responsive design implemented with CSS Grid and Flexbox for optimal viewing across devices.
- **Sidebar stacks above products on mobile devices** for seamless mobile experience.
- Professional navigation bar with active states and dynamic cart item count badge.
- Product cards display images, names, store info, prices, popularity badges, and distance.
- Modern gradient slider for price filtering and distinct highlights for active filters.

**Technical Implementations & Feature Specifications:**
- **Multi-page Structure:** Includes Home, Stores, Products, Product Detail, Cart, and Sign-Up pages.
- **Centralized Product Catalog:** A single JavaScript array (`script.js`) acts as the source of truth for all product data, including categories, sales (popularity), and distance.
- **Dynamic Product Display:** Products are dynamically rendered with images, prices, popularity badges (e.g., "🔥 Best Seller"), and distance information (e.g., "📍 1.2 km away").
- **Search & Filtering:**
    - **Product Search:** Global search functionality on the Home and Products pages.
    - **Category Filtering:** On the Products page, allowing filtering by "All," "Electronics," "Groceries," and "Fashion."
    - **Price Filtering:** On the Products page, with a range slider, input boxes, and quick filter buttons (e.g., "Under Rs. 2,000").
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