<<<<<<< HEAD
# EasyMart - Simple MERN eCommerce Website

EasyMart is a beginner-friendly MERN stack eCommerce project made for a student resume. It includes authentication, product browsing, cart management, and a small admin dashboard for product CRUD operations.

## Tech Stack

- MongoDB with Mongoose
- Express.js and Node.js
- React.js with functional components and hooks
- React Router
- Axios
- JWT authentication
- bcrypt password hashing
- Tailwind CSS

## Features

- User signup and login
- Product listing page
- Product details page
- Add to cart
- Cart quantity update and remove item
- Admin dashboard
- Admin add, edit, and delete products
- Product search and category filter
- Responsive navbar with cart count
- Loading and error states
- Dummy product seed data

## Folder Structure

```text
.
├── backend
│   ├── config
│   ├── data
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend
│   ├── public
│   ├── src
│   │   ├── api
│   │   ├── components
│   │   ├── context
│   │   ├── pages
│   │   └── utils
│   ├── .env.example
│   ├── package.json
│   └── tailwind.config.js
└── README.md
```

## Setup

### 1. Start MongoDB

Make sure MongoDB is running locally. The default database URL used by the project is:

```bash
mongodb://127.0.0.1:27017/mern_ecommerce
```

### 2. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
npm run seed
npm run dev
```

The backend runs on:

```text
http://localhost:5000
```

Seeded admin login:

```text
Email: admin@example.com
Password: admin123
```

### 3. Frontend Setup

Open a second terminal:

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

The frontend runs on:

```text
http://localhost:5173
```

## Environment Variables

Backend `.env`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/mern_ecommerce
JWT_SECRET=replace_this_with_a_long_secret
CLIENT_URL=http://localhost:5173
```

Frontend `.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

## API Routes

Auth:

- `POST /api/auth/signup`
- `POST /api/auth/login`
- `GET /api/auth/profile`

Products:

- `GET /api/products`
- `GET /api/products/categories`
- `GET /api/products/:id`
- `POST /api/products` admin only
- `PUT /api/products/:id` admin only
- `DELETE /api/products/:id` admin only

Cart:

- `GET /api/cart`
- `POST /api/cart`
- `PUT /api/cart/:productId`
- `DELETE /api/cart/:productId`

## Interview Explanation

This project uses JWT to protect private routes. The frontend stores the logged-in user in `localStorage`, and Axios attaches the token to API requests. The backend checks the token with Express middleware before allowing cart actions or admin product changes.

The app avoids Redux to keep the project simple. React Context manages authentication and cart state, which is enough for this project size.

## What Is Not Included

- Payment gateway
- Redux
- Docker
- TypeScript
- WebSockets
- AI features
- Microservices
=======
# EasyMart
A simple Ecommerce Web Application
>>>>>>> 46a44410a484ec01218a600633bbcd4a7fecc361
