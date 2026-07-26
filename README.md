# NOVA - Modern Product Listing & E-Commerce Store

A responsive, high-performance E-Commerce product listing application built with **Next.js 16**, **TypeScript**, **Tailwind CSS**, and **Google Fonts**.

🌐 **Live Demo:** [https://productlist-amber.vercel.app](https://productlist-amber.vercel.app) *(Replace with your exact Vercel URL after deploying)*

---

## 🌟 Features

- **Live Data Fetching**: Fetches real-time products from the [Fake Store API](https://fakestoreapi.com/products).
- **Responsive Layout**: Custom card grid designed for mobile (1-col), tablet (2-col), and desktop (3 to 4-col).
- **Multi-Criteria Filtering & Search**:
  - Real-time title, category, and description search.
  - Category filters (*Men's Clothing*, *Women's Clothing*, *Jewelery*, *Electronics*).
  - Dynamic price range slider.
  - Rating filters (4★ & up, 3★ & up, etc.).
- **Sorting Options**: Sort by price (low-to-high, high-to-low), rating, or featured items.
- **Grid & List Views**: Easily toggle between card grid and list layouts.
- **Cart Management**: Dynamic header cart count badge and instant feedback when adding items.
- **Aesthetic Typography**: Styled with Google Fonts (*Cormorant Garamond* for luxury headings and *Jost* for body text).

---

## 🚀 How to Run the Project Locally

Follow these simple steps to run the application on your computer:

### 1. Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (version 18 or higher recommended).

### 2. Clone the Repository
```bash
git clone https://github.com/Kashish0223/productlist.git
cd productlist
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Start the Development Server
```bash
npm run dev
```

### 5. Open in Browser
Open [http://localhost:3000](http://localhost:3000) in your web browser to view the app.

---

## 💡 What I Would Improve With More Time

1. **Full Checkout & Payment Gateway**: Integrate a shopping cart sidebar/modal and simulated Stripe payment checkout flow.
2. **State & Wishlist Persistence**: Save cart items and favorite wishlist items to `localStorage` or a database so items persist on page reloads.
3. **Product Detail View**: Create dynamic `/product/[id]` pages for detailed views, customer reviews, and related product recommendations.
4. **Automated Testing**: Add unit and integration tests using **Jest** and **React Testing Library** / **Playwright** for grid filtering and cart actions.
