
---

# README для frontend

```md
# E-Commerce Frontend

## Overview

This frontend is built with **Next.js App Router**, **Tailwind CSS**, **Zustand**, and **Axios**.  
It connects to the NestJS backend and provides the main user and admin flows of the e-commerce demo platform.

The frontend includes:
- public store UI
- authentication pages
- cart and checkout flow
- user dashboard
- admin pages

---

## Tech Stack

- **Next.js**
- **React**
- **TypeScript**
- **Tailwind CSS**
- **Zustand**
- **Axios**

---

## Features

### Public Store
- Home page
- Product catalog
- Product detail page
- Cart
- Checkout
- Order success page

### Authentication
- Login page
- Register page
- Forgot password UI

### User Dashboard
- Orders page
- Profile page
- Notifications page
- Addresses page
- Settings page

### Admin Panel
- Admin dashboard
- Orders management
- Products page
- Users page

---

## Project Structure

```txt
app/
  admin/
  cart/
  checkout/
  dashboard/
  forgot-password/
  login/
  order-success/
  products/
  register/
  layout.tsx
  page.tsx

src/
  components/
  lib/
  store/