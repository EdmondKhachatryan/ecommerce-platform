# E-Commerce Platform (Full Stack)

This project is a full-stack e-commerce application built as an assignment.
It includes a backend API with authentication and order management, and a frontend built with Next.js.

---

## Project Structure

```
E-Conn/
├── ecommerce-backend   # NestJS + Prisma API
├── ecommerce-frontend  # Next.js 16 + Tailwind UI
```

---

## Features

### Authentication

* User registration
* Login with JWT
* Protected routes

### Products

* Product listing
* Product detail page

### Cart & Checkout

* Add to cart (only for authenticated users)
* Cart management
* Order creation

### User Dashboard

* View personal orders
* Profile page
* Settings (dark mode)

### Admin Panel

* View all orders
* Update order status
* Manage products (create/delete)
* Manage users (role + activation)

---

## Tech Stack

### Backend

* NestJS
* Prisma ORM
* SQLite
* JWT authentication

### Frontend

* Next.js 16 (App Router)
* Tailwind CSS
* Zustand (state management)
* Axios

---

## Getting Started

### 1. Clone repository

```
git clone https://github.com/EdmondKhachatryan/ecommerce-platform.git
cd ecommerce-platform
```

---

### 2. Install dependencies

#### Backend

```
cd ecommerce-backend
npm install
npm run db:setup
npm run dev
```

#### Frontend

```
cd ../ecommerce-frontend
npm install
```

---

### 3. Run project

#### Backend

```
cd ecommerce-backend
npm run start:dev
```

Runs on:

```
http://localhost:3001
```

#### Frontend

```
cd ecommerce-frontend
npm run dev
```

Runs on:

```
http://localhost:3000
```

---

## API Overview (Backend)

### Auth

* POST `/auth/register`
* POST `/auth/login`
* GET `/auth/me`

### Products

* GET `/products`
* GET `/products/:id`
* POST `/products` (admin)
* DELETE `/products/:id` (admin)

### Orders

* POST `/orders`
* GET `/orders`
* GET `/orders/all` (admin)
* PATCH `/orders/:id/status` (admin)

### Users (Admin)

* GET `/users`
* PATCH `/users/:id/role`
* PATCH `/users/:id/status`

---

## Notes

* Guests cannot add items to cart or place orders
* Unauthorized users are redirected to login
* Dark mode is implemented using Zustand + Tailwind
* Database is SQLite (dev.db)

---

## Demo Flow

1. Register a new user
2. Login
3. Browse products
4. Add to cart
5. Checkout
6. View order in dashboard
7. (Admin) manage orders and users

