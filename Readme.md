# ReactJS - Online Shoe Store (Hooks)

An interactive online shoe store built with React and Vite using the `useState` hook to manage shopping cart state.

## Features

- **Shoe Catalog (Left Panel):** Displays a collection of shoes with image, category, name, price, description, and an **Add to Cart** button.
- **Shopping Cart (Right Panel):** Shows selected shoes with thumbnail, name, unit price, quantity, and item subtotal.
- **Add & Quantity Controls:**
  - Click **Add to Cart** to add a shoe or increment its quantity if already in the cart.
  - Use **`+`** and **`-`** controls in the cart to increase or decrease item quantity (decreasing from `1` automatically removes the item).
  - Click **Remove** to delete an item from the cart, or **Clear all** to empty the cart.
- **Cart Total:** Dynamically calculates and displays the total number of items and total cost of all items in the shopping cart.

## Project Structure

```text
sagarika_task25/
├── index.html
├── package.json
├── vite.config.js
├── Readme.md
└── src/
    ├── App.jsx
    ├── App.css
    ├── index.css
    ├── main.jsx
    ├── assets/shoes/       # Local SVG shoe illustrations
    ├── components/
    │   ├── CartItem.jsx
    │   ├── ShoeCard.jsx
    │   ├── ShoeList.jsx
    │   └── ShoppingCart.jsx
    ├── data/shoes.js
    └── utils/currency.js
```

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- npm

## Getting Started

1. Navigate to the project folder:
   ```bash
   cd sagarika_task25
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open the local URL shown in the terminal (typically `http://localhost:5173`) in your browser.

## Build for Production

```bash
npm run build
```

The production-ready static files are generated inside the `dist/` directory, ready to deploy to GitHub Pages, Netlify, or Vercel.
