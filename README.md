# Food Delivery Web

## Project Description (300 words)
Food Delivery Web is a full-stack, multi-panel web application designed to simulate a modern food ordering ecosystem. The project is split into three coordinated applications: a customer-facing frontend, an admin dashboard, and a Node.js/Express backend API with MongoDB persistence. Together, they cover the primary flow of discovering food, managing a cart, placing online orders, and maintaining catalog data.

On the customer side, users can browse categorized food items, review restaurant listings, open detailed restaurant pages, and submit table-booking requests. Authentication is implemented with JWT tokens, allowing registered users to securely manage cart data and place orders. Checkout integrates Stripe to create hosted payment sessions, while address and order payloads are stored in the backend. The cart module includes quantity controls, coupon-based discount logic, delivery fee handling, and total calculations in real time.

On the operations side, the admin panel enables CRUD-style management of foods and restaurants. Admin users can upload images, create new entries, list all records, and remove outdated items. Uploaded media is served from the backend uploads directory through a static route, allowing seamless rendering in both frontend and admin interfaces.

The backend follows a controller-route-model structure and includes modules for users, food items, restaurants, carts, and orders. It also supports restaurant booking confirmations via Nodemailer, sending email notifications after a booking request is made.

Overall, this project demonstrates practical full-stack engineering concepts including API design, token-based auth, file uploads with Multer, payment integration, state management in React, and coordinated multi-app deployment. It is suitable as a portfolio-grade MERN architecture example, with clear room for production hardening such as role-based authorization, environment-based configuration, stronger validation, order status workflows, and automated testing.

## Architecture
- `frontend/`: Customer React app (Vite)
- `admin/`: Admin React app (Vite)
- `backend/`: Express API + MongoDB + Stripe + Nodemailer
- `assets/`: Shared/static asset storage for project resources

## Core Features
- User signup/login with JWT token issuance
- Food listing and category-based browsing
- Cart management (add/remove/list) tied to authenticated user
- Coupon discount support in cart and checkout flow
- Stripe Checkout session creation for payments
- Restaurant listing and individual restaurant detail page
- Restaurant booking request with confirmation email
- Admin panel to add/list/remove foods
- Admin panel to add/list/remove restaurants
- Image upload and static serving via `/images/*`

## Tech Stack
- Frontend/Admin: React, Vite, React Router, Axios, React Toastify
- Backend: Node.js, Express, Mongoose, Multer, JWT, Bcrypt, Stripe, Nodemailer
- Database: MongoDB (Atlas)

## API Overview
- `POST /api/user/register`
- `POST /api/user/login`
- `GET /api/food/list`
- `POST /api/food/add`
- `PUT /api/food/update`
- `POST /api/food/remove`
- `GET /api/restaurant/listhotels`
- `POST /api/restaurant/addhotel`
- `POST /api/restaurant/removehotel`
- `POST /api/restaurant/bookHotel`
- `POST /api/cart/add` (auth)
- `POST /api/cart/remove` (auth)
- `GET /api/cart/list` (auth)
- `POST /api/order/place` (auth)

## Local Setup
### 1) Backend
```bash
cd backend
npm install
npm run server
```
Runs on `http://localhost:8080`.

### 2) Frontend (Customer)
```bash
cd frontend
npm install
npm run dev
```

### 3) Admin
```bash
cd admin
npm install
npm run dev
```

## Environment Variables (Backend)
Create `backend/.env` with:
```env
JWT_SECRET=your_jwt_secret
STRIPE_SECRET_KEY=your_stripe_secret
GMAIL=your_gmail_address
APP_PASSWORD=your_gmail_app_password
EMAIL=sender_email_for_booking_confirmation
```

## Important Notes
- The current `backend/config/db.js` contains a hardcoded MongoDB connection string. Move this to an environment variable before publishing.
- CORS is currently open for all origins.
- `admin/src/pages/Foods/Orders/Orders.jsx` is currently a placeholder.

## Future Improvements
- Add role-based authorization for admin routes
- Add order verification webhook/status update flow for Stripe
- Add input validation and centralized error handling
- Add automated tests (API + UI)
- Replace hardcoded service URLs with environment-based configs
