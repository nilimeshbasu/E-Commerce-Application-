# NeonCart — Redux Toolkit E-Commerce Application

A full-featured e-commerce web application built with **React**, **Vite**, and **Redux Toolkit**, featuring normalized product entities, asynchronous API fetching with fallback handling, memoized selectors, a dynamic pricing engine, simulated authentication with protected checkout, state persistence, and unit/integration tests.

**Live Demo:** https://e-commerce-application-orpin-ten.vercel.app/  
**Repository:** https://github.com/nilimeshbasu/E-Commerce-Application-

---

## Features

- **Redux Toolkit Store (`configureStore`):** Centralizes `products`, `cart`, `auth`, and `orders` slices with custom action logging/analytics middleware and `localStorage` persistence.
- **Normalized Catalog (`createEntityAdapter` + `createAsyncThunk` + `extraReducers`):** Fetches products from the Fake Store API with automatic fallback artwork and handles `pending`, `fulfilled`, and `rejected` states.
- **Search, Filter & Sort (`createSelector`):** Memoized selectors power real-time keyword search, category filtering, price/rating sorting, and product detail views.
- **Cart & Pricing Engine:** Add/remove items, update quantities, apply promo codes (such as `SAVE15`), and calculate subtotal, tier/promo discounts, tax, and final payable total.
- **Simulated Auth & Checkout Flow:** Sign in/out, protect checkout access, place orders asynchronously, view confirmation banners, and inspect persisted order history.
- **Testing:** Store reducers, memoized selectors, and async thunks verified using **Vitest**.

---

## Tech Stack

- **Frontend:** React, Vite, JavaScript (ES6+)
- **State Management:** Redux Toolkit (`@reduxjs/toolkit`), React Redux (`react-redux`)
- **Styling:** Custom CSS dark-gradient glassmorphism with responsive layout and SVG fallbacks
- **Testing:** Vitest
- **Deployment:** Vercel

---

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm

### Installation & Local Development

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/nilimeshbasu/E-Commerce-Application-.git](https://github.com/nilimeshbasu/E-Commerce-Application-.git)
   cd E-Commerce-Application-