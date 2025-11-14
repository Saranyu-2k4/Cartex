# Cartex E-Commerce Website

## Overview
Cartex is a simple multi-page e-commerce website that allows customers to browse products from different stores and add items to their shopping cart. The website also provides sign-up functionality for both customers and store owners.

**Technology Stack:** Vanilla HTML5, CSS3, and JavaScript (no frameworks)

## Current State
The website is fully functional with three main pages:
- Home page with navigation and feature highlights
- Stores page displaying high-rated stores with product listings
- Sign-up page with dual forms for customers and store owners

## Project Structure

```
/
├── index.html      # Home page with welcome message and features
├── stores.html     # Store listings and product display
├── signup.html     # Sign-up forms for customers and store owners
├── style.css       # Global styling and responsive design
├── script.js       # JavaScript for interactivity and data management
└── replit.md       # This documentation file
```

## Recent Changes (November 14, 2025)
- Created complete multi-page website structure
- Implemented navigation system linking all pages
- Added three stores with product catalogs:
  - Store A - Fresh Groceries (Apple, Banana, Orange)
  - Store B - Tech Hub (Laptop, Keyboard, Mouse)
  - Store C - Fashion Outlet (T-shirt, Jeans, Shoes)
- Built dynamic product display functionality
- Created shopping cart system with add-to-cart feature
- Implemented dual sign-up forms with tab switching
- **Added product search functionality across all stores**
- Styled website with clean, centered layout and responsive design
- Set up Python HTTP server workflow on port 5000

## Features

### Home Page (index.html)
- Welcome heading and intro text
- Navigation bar linking to all pages
- Three feature cards highlighting website benefits
- Call-to-action button to browse stores

### Stores Page (stores.html)
- **Product search bar** - Search across all stores by product name
- Displays three high-rated stores with ratings and descriptions
- "View Products" button for each store
- Dynamic product display section
- **Search results** - Shows matching products with store information
- Add to Cart functionality with visual feedback
- Cart notification popup
- Enter key support for quick search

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
- Store data management with product catalogs
- Dynamic product display based on store selection
- **Product search across all stores** - Case-insensitive matching
- **Search results display** - Shows product name, store name, and add to cart option
- Shopping cart array to track added items
- Tab switching for sign-up forms
- Form submission handling with console logging
- Visual notifications for user actions
- Enter key handling for search input
- DOMContentLoaded initialization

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
