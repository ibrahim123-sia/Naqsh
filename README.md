# Naqsh

> A full-featured MERN jewellery e-commerce store — browse collections, shop securely with PayFast, and manage the catalog from a complete admin dashboard.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-2-764ABC?logo=redux&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-4-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose_8-47A248?logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-000000?logo=jsonwebtokens&logoColor=white)
![Cloudinary](https://img.shields.io/badge/Cloudinary-Images-3448C5?logo=cloudinary&logoColor=white)
![PayFast](https://img.shields.io/badge/Payments-PayFast-0A4C8B)

Naqsh is a production-style jewellery e-commerce platform built on the MERN stack with Redux Toolkit for state management. Shoppers can browse gender-based collections, filter and sort products, manage a cart, and check out through a real PayFast payment flow. Accounts are secured with JWT and verified via email OTP, images are hosted on Cloudinary, and a role-protected admin dashboard provides full product, order, and user management.

<p align="center">
  <img src="preview.png" alt="Naqsh preview" />
</p>

## ✨ Features

### Storefront
- **Collections & catalog** — browse products by gender-based collections with a filter sidebar and sort options.
- **Product detail pages** — full product view with add-to-cart.
- **Cart drawer & checkout** — persistent cart with a dedicated checkout flow.
- **PayFast payments** — server-side hash generation and a return/confirmation page for real payment processing.
- **Orders** — order confirmation, order detail, and "My Orders" history.
- **Newsletter** — email subscription capture.
- **Support pages** — About Us, FAQ, Contact Us, and Features.
- **Toasts** — user feedback via Sonner and React-Toastify.

### Authentication
- **Email OTP registration** — 6-digit OTP sent via Nodemailer with a 5-minute expiry and rate limiting.
- **JWT auth** — token-based sessions with bcrypt-hashed passwords.
- **Protected routes** — role-based access control on the client and server.

### Admin Dashboard
- **Product management** — create, edit, and delete products with Cloudinary image uploads.
- **Order management** — view and update customer orders.
- **User management** — administer registered users.

## 🛠️ Tech Stack

**Frontend:** React 18, Redux Toolkit, React Redux, React Router 7, Vite 6, Tailwind CSS 3, Axios, React Icons, React-Toastify, Sonner

**Backend:** Node.js, Express 4, Mongoose 8 (MongoDB), JSON Web Token, bcryptjs, Cloudinary, Multer, streamifier, Nodemailer, express-rate-limit, CORS, dotenv

**Payments:** PayFast

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- MongoDB connection string (local or Atlas)
- Cloudinary account (for product images)
- A Gmail account / app password for OTP email (or another SMTP provider)
- PayFast merchant credentials (for checkout)

### Installation

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### Environment Variables

Create a `.env` file inside `backend/`:

```env
# Database & server
MONGODB_URI=your_mongodb_connection_string
PORT=9200
JWT_SECRET=your_jwt_secret

# Cloudinary (product image uploads)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Email OTP (Nodemailer / Gmail)
EMAIL_USER=your_email_address
EMAIL_PASS=your_email_app_password

# PayFast payments
PAYFAST_MERCHANT_ID=your_merchant_id
PAYFAST_SECURED_KEY=your_secured_key
PAYFAST_STORE_ID=your_store_id
PAYFAST_CHECKOUT_URL=payfast_checkout_url
PAYFAST_RETURN_URL=your_return_url
FRONTEND_URL=http://localhost:5173
```

Create a `.env` file inside `frontend/`:

```env
VITE_BACKEND_URL=http://localhost:9200
```

> Never commit real secrets. Use app-specific passwords for email and keep payment credentials out of version control.

### Running Locally

```bash
# Terminal 1 — backend (http://localhost:9200)
cd backend
npm run dev        # nodemon, or: npm start
npm run seed       # optional: seed sample products

# Terminal 2 — frontend (http://localhost:5173)
cd frontend
npm run dev
```

## 📁 Project Structure

```
Naqsh/
├── backend/
│   ├── server.js          # Express app, route mounting, DB connect
│   ├── config/            # db.js, payfast.js, Cloudinary setup
│   ├── models/            # User, Product, Cart, Checkout, Order, Subscriber
│   ├── routes/            # users, products, cart, checkout, orders, upload,
│   │                      #   subscribers, payfast, admin (users/products/orders)
│   ├── middleware/        # authMiddleware (JWT protect)
│   ├── utils/             # payfastHash, checkoutHelpers
│   ├── data/ & seeder.js  # sample products + seeding script
│   └── package.json       # name: naqsh-backend
├── frontend/
│   ├── src/
│   │   ├── Pages/         # Home, Login, Register, Profile, Collection, Orders, PayFast return...
│   │   ├── components/    # Product, Cart, Admin, Layout, Common (+ Support pages)
│   │   ├── redux/         # store + slices (auth, cart, product, checkout, order, admin*)
│   │   └── App.jsx        # Routes (storefront + protected admin)
│   └── package.json       # name: naqsh-frontend
```

---

<p align="center">Built by <b>Syed Ibrahim Ali</b> — Full-Stack &amp; AI Engineer</p>
