# 🌐 Rozgar Frontend

<div align="center">

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-Build-646CFF?style=for-the-badge&logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?style=for-the-badge&logo=tailwindcss)
![React Router](https://img.shields.io/badge/React_Router-Routing-CA4245?style=for-the-badge&logo=reactrouter)
![Axios](https://img.shields.io/badge/Axios-API-5A29E4?style=for-the-badge)
![WebSocket](https://img.shields.io/badge/WebSocket-Real--Time-green?style=for-the-badge)

**Modern React frontend for Rozgar — a B2B marketplace connecting buyers and verified suppliers across India.**

<img width="927" height="404" alt="Screenshot 2026-07-11 140125" src="https://github.com/user-attachments/assets/759e084f-acd9-4740-86e6-6fe5997be205" />


</div>

---

# 📖 Overview

Rozgar Frontend is a responsive single-page application built with **React** and **Vite** that enables businesses to discover suppliers, manage RFQs, negotiate quotations, communicate in real time, and track orders through an intuitive interface.

The application focuses on providing a fast, responsive, and user-friendly experience for buyers, suppliers, and administrators.

---

# ✨ Features

## 👤 Authentication

- Secure Login
- User Registration
- JWT Authentication
- Protected Routes
- Forgot Password
- Email Verification

---

## 🏢 Business Management

- Register Business
- Business Profile
- Company Verification
- GST & PAN Details
- Upload Business Documents

---

## 📦 Product Management

- Browse Products
- Add/Edit Products
- Product Categories
- Image Upload
- Product Search & Filters

---

## 📄 RFQ Management

Buyers can:

- Create RFQs
- View Supplier Quotations
- Compare Quotes
- Accept Quotations

Suppliers can:

- View Available RFQs
- Submit Quotations
- Track RFQ Status

---

## 💬 Real-Time Chat

- Buyer ↔ Seller Messaging
- Instant Updates
- WebSocket Communication
- Conversation History

---

## 💳 Payments

- Razorpay Checkout
- Secure Payment Flow
- Payment Confirmation

---

## 🔔 Notifications

- Order Updates
- RFQ Status
- Chat Notifications
- Payment Alerts

---

## 📱 Responsive Design

- Mobile Friendly
- Tablet Support
- Desktop Optimized
- Modern UI Components

---

# 🛠 Tech Stack

| Category | Technology |
|-----------|------------|
| Framework | React |
| Build Tool | Vite |
| Styling | Tailwind CSS |
| Routing | React Router |
| HTTP Client | Axios |
| Authentication | JWT |
| State Management | React Hooks / Context API |
| Real-Time | WebSocket (SockJS + STOMP) |
| Payment | Razorpay |
| Deployment | Vercel |

---

# 🏗 Application Architecture

```text
                User

                 │

                 ▼

          React Application

     ┌────────────────────────┐
     │                        │
     │ Authentication         │
     │ Dashboard              │
     │ Product Management     │
     │ RFQ Module             │
     │ Chat Module            │
     │ Payment Module         │
     │ Profile Management     │
     └────────────────────────┘

                 │

           Axios API Calls

                 │

                 ▼

       Spring Boot Backend API
```

---

# 📂 Project Structure

```
src
├── assets
├── components
├── pages
├── layouts
├── hooks
├── context
├── services
├── api
├── utils
├── routes
├── styles
└── App.jsx
```

---

# 🚀 Getting Started

## Clone Repository

```bash
git clone https://github.com/SarthakBhushan/Rozgar-Frontend.git

cd Rozgar-Frontend
```

---

## Install Dependencies

```bash
npm install
```

or

```bash
pnpm install
```

---

## Configure Environment

Create a `.env` file.

```env
VITE_API_URL=http://localhost:8080/api
VITE_RAZORPAY_KEY_ID=your_key
```

---

## Run Development Server

```bash
npm run dev
```

Application runs on

```
http://localhost:5173
```

---

## Build Production Version

```bash
npm run build
```

Preview locally

```bash
npm run preview
```

---

# 🎨 UI Highlights

- Clean Dashboard
- Modern Card Layouts
- Responsive Navigation
- Interactive Tables
- Search & Filters
- Real-Time Chat Interface
- Profile Management
- Business Dashboard

---

# 📸 Screenshots

> Add screenshots after deployment.

```
Home Page

Dashboard

Business Profile

Product Catalog

RFQ Listing

Quotation Details

Chat Module

Payment Screen
```

---

# 🔄 User Workflow

```text
Register

      │

Create Business

      │

Browse Products

      │

Create RFQ

      │

Receive Quotations

      │

Chat with Supplier

      │

Accept Quote

      │

Make Payment

      │

Track Order
```

---

# 🔗 Backend Integration

The frontend communicates with the backend using REST APIs and WebSockets.

Main integrations include:

- Authentication APIs
- Product APIs
- Business APIs
- RFQ APIs
- Chat APIs
- Payment APIs
- Notification APIs

---

# ⚡ Performance Optimizations

- Lazy Loading
- Code Splitting
- Optimized Assets
- Fast Vite Build
- API Request Caching
- Responsive Images

---

# 🌍 Deployment

Recommended deployment platforms:

- Vercel
- Netlify
- GitHub Pages (Static)

Configure the backend API URL before deployment.

---

# 🔮 Future Improvements

- AI-powered product recommendations
- Advanced analytics dashboard
- Dark mode
- Push notifications
- Offline support
- Multi-language support
- Progressive Web App (PWA)
- Voice-assisted search

---

# 🤝 Contributing

Contributions are welcome.

1. Fork the repository

2. Create a feature branch

```bash
git checkout -b feature/new-feature
```

3. Commit changes

```bash
git commit -m "Add new feature"
```

4. Push

```bash
git push origin feature/new-feature
```

5. Open a Pull Request

---

# 📄 License

This project is licensed under the MIT License.

---

# 👨‍💻 Author

**Sarthak Bhushan**

- GitHub: https://github.com/SarthakBhushan
- LinkedIn: https://linkedin.com/in/sarthakbhushan

---

<div align="center">

⭐ If you found this project useful, consider giving it a star!

</div>
