# E-Commerce Backend

## Overview

This backend is built with **NestJS**, **Prisma**, and **SQLite** for an e-commerce demo platform.  
It provides authentication, role-based access control, product and category management, order processing, and admin endpoints.

The backend is designed to support:
- public store pages
- user dashboard
- admin panel

---

## Tech Stack

- **NestJS**
- **Prisma ORM**
- **SQLite**
- **JWT Authentication**
- **bcrypt**
- **class-validator / class-transformer**

---

## Features

### Authentication
- User registration
- User login
- JWT-based authentication
- Protected routes
- Current user endpoint (`/auth/me`)

### Role-Based Access Control
- `USER` and `ADMIN` roles
- Admin-only routes using guards and custom roles decorator

### Categories
- Get categories
- Create category

### Products
- Get all products
- Get product by ID
- Create product
- Update product
- Delete product

### Orders
- Create order
- Get current user orders
- Get all orders (admin)
- Update order status (admin)

### Users Admin
- Get all users
- Update user role
- Activate / deactivate user

---

## Project Structure

```txt
src/
  auth/
  users/
  products/
  categories/
  orders/
  prisma/
  common/