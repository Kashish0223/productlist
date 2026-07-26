# NOVA - Product Listing Page

A modern, responsive e-commerce product catalog built with **Next.js 16**, **TypeScript**, **Tailwind CSS**, and data fetched dynamically from the public **Fake Store API** (`https://fakestoreapi.com/products`).

---

## 🌐 Live Demo

- **Vercel Live URL**: [https://productlist-kashish.vercel.app](https://productlist-kappa-two.vercel.app/) *(Replace with your deployed Vercel link)*

---

## ✨ Features

- **Live API Integration**: Fetches real-time product data directly from the Fake Store API.
- **Custom Product Cards**: Clean card design showing product image, title, short description, formatted price, and animated "Add to Cart" button.
- **Multi-Criteria Filtering**: Filter products by category, interactive price range slider, and minimum star rating.
- **Real-Time Client Search**: Search box filtering products instantly by title or category.
- **Responsive Layout**: Mobile-first design (1 column on mobile, 2 on tablet, 3-4 on desktop) with a mobile filter drawer.
- **View Toggle**: Switch seamlessly between Grid View and List View.
- **Luxury Typography**: Styled using Google Fonts (`Cormorant Garamond` for headings & `Jost` for body text).

---

## 🚀 How to Run Locally

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Kashish0223/productlist.git
   cd productlist
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   Navigate to [http://localhost:3000](http://localhost:3000).

---

## 💡 Future Improvements (With More Time)

- **Persistent Cart & Checkout**: Integrate local storage or Context API for a persistent shopping cart with full checkout flow.
- **Server-Side Pagination & Infinite Scroll**: Implement pagination or lazy loading to handle large product catalogs efficiently.
- **Automated Testing**: Add unit and integration tests using **Jest** and **React Testing Library** to test filtering, search, and API states.
- **Product Detail Modal/Page**: Add a dedicated detail view for each product with high-res image gallery and customer reviews.
