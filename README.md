# 🌐 KaroBiz Frontend (Rozgar)

<div align="center">

![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-5.3-646CFF?style=for-the-badge&logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38BDF8?style=for-the-badge&logo=tailwindcss)
![React Query](https://img.shields.io/badge/React_Query-5.51-FF4154?style=for-the-badge&logo=reactquery)
![React Router](https://img.shields.io/badge/React_Router-6.26-CA4245?style=for-the-badge&logo=reactrouter)

**Modern B2B marketplace application connecting buyers and verified suppliers across India.**

</div>

---

# 📖 Overview

KaroBiz Frontend is a single-page application built with **React 18**, **Vite 5**, **Tailwind CSS 3**, and **React Query 5**. It provides a clean B2B interface for browsing business directories, posting RFQs, evaluating seller quotations, chatting in real-time, and managing orders and payments via Razorpay.

---

# ✨ Features

### 👤 User Authentication
- Email registration with 6-digit OTP verification
- JWT session management with auto-logout handling
- Protected routes for buyers, sellers, and administrators

### 🏢 Business Profile & Catalog
- Business setup and profile updates with optional GST/PAN numbers
- Product catalog creation, editing, and image uploads
- Categorized browsing with pagination

### 📄 RFQ & Quotation Flow
- Requirement posting with target prices, quantities, and deadlines
- Seller quotation submission
- Quote comparison and acceptance with order generation

### 💬 Real-Time Chat
- STOMP/SockJS real-time chat between buyer and seller
- Persistent conversation history and unread message indicators

### 💳 Order & Payment Management
- Order tracking across lifecycle states (`CONFIRMED` → `PROCESSING` → `SHIPPED` → `DELIVERED`)
- Razorpay checkout integration with 18% GST calculation
- Invoice viewing and download upon successful payment

---

# 🛠 Tech Stack

| Category | Technology |
|-----------|------------|
| Library | React 18.3 |
| Build Tool | Vite 5.3 |
| Styling | Tailwind CSS 3.4 |
| Data Fetching | TanStack React Query 5 |
| HTTP Client | Axios 1.7 |
| Real-Time | SockJS Client & STOMPjs |
| Routing | React Router DOM 6 |
| Toasts | React Hot Toast |
| Icons | Lucide React |

---

# 🚀 Getting Started

## 1. Install Dependencies
```bash
npm install
```

## 2. Configure Environment Variables
Create a `.env` file in the project root:
```env
VITE_API_URL=http://localhost:8080/api/v1
VITE_WS_URL=http://localhost:8080/ws
VITE_RAZORPAY_KEY_ID=rzp_test_placeholder
```

## 3. Run Development Server
```bash
npm run dev
```
Application runs at `http://localhost:5173`.

## 4. Build for Production
```bash
npm run build
```

---

# 📄 License
MIT License.
