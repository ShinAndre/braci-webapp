#  Braci — Smash Burger Web App

> A full-stack ordering web app for **Braci**, a fictional Italian smash-burger chain.
> Browse the menu, build your order, sign in and check out — all backed by a secure REST API and a relational database.

![Vue](https://img.shields.io/badge/Vue-3.5-42b883?logo=vuedotjs&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646cff?logo=vite&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952b3?logo=bootstrap&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Express_5-339933?logo=nodedotjs&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-8-4479a1?logo=mysql&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT_+_httpOnly_cookie-000000?logo=jsonwebtokens)

---

##  About the project

**Braci** was built as a **start2impact** project. It's a single-page app for a restaurant brand where users can:

- browse a **menu loaded from the database**, filtered by category
- add products to a **persistent cart** (it survives a page reload)
- **sign up / log in** with a secure session
- **place orders**, priced on the server and saved in a single database transaction
- view their **order history**
- **find a restaurant** by city or postal code
- **subscribe to the newsletter** and send **contact** or **job application** messages

>  Braci S.r.l. is a made-up brand. Orders are stored, but nothing is cooked, delivered or charged.

---

##  Features

### Frontend
- **Single-page layout**: hero, menu, brand story, locations and footer
- **Category filters** (All / Burger / Chicken / Sides) on the product grid
- **Cart drawer** with quantity controls, a cap of 20 per product and a live subtotal, saved to `localStorage` and checked again on load
- **Cart pruning**: products no longer on the menu are removed from saved carts
- **Login / sign-up modal** with clear error messages per HTTP status (400, 401, 409, 429)
- **Order history drawer** showing date, status, line items and total
- **Location search** by city name or postal code
- **Info modals**: allergen table (built from the database), Contact, Work with us, Privacy, Cookies, Terms
- **Toast notifications** for user feedback
- **Responsive** with Bootstrap 5 and a collapsible mobile menu
- **Accessibility**: ARIA dialog roles, labelled inputs, `aria-live` search results, Escape closes modals

### Backend
- **REST API** built on Express 5 with ES modules
- **Authentication** with bcrypt password hashing and a JWT stored in an **httpOnly, SameSite cookie** (marked `secure` in production)
- **Strong password policy**: at least 12 characters, with uppercase, lowercase, a digit and a symbol (Unicode-aware, max 72 bytes to match bcrypt's limit)
- **Server-side pricing**: totals come from database prices, counted in cents to avoid rounding errors. The client never sends prices.
- **Transactional orders**: the `orders` and `order_items` rows are written together, or the whole write is rolled back
- **Input validation** on every write endpoint
- **Rate limiting** on login, sign-up, newsletter and messages
- **SQL-injection safe**: parameterised queries everywhere, with `LIKE` wildcards escaped in search
- **CORS** restricted to the frontend origin, with credentials allowed

---

##  Tech stack

| Layer      | Technologies                                                                 |
| ---------- | ---------------------------------------------------------------------------- |
| Frontend   | Vue 3 (Composition API, `<script setup>`), Vite, Bootstrap 5, BootstrapVueNext, Axios |
| Backend    | Node.js, Express 5, mysql2 (promise pool), jsonwebtoken, bcrypt, cookie-parser, cors, express-rate-limit, dotenv |
| Database   | MySQL / MariaDB (InnoDB, utf8mb4)                                            |

---

##  Project structure

```
braci-webapp/
├── backend/
│   ├── server.js                 # Entry point (loads .env, starts the server)
│   └── src/
│       ├── app.js                # Express app, middleware, route mounting
│       ├── config/db.js          # MySQL connection pool
│       ├── middleware/
│       │   └── auth.middleware.js# JWT cookie verification
│       ├── routes/               # auth, products, orders, locations, newsletter, messages
│       └── controllers/          # Request handling + validation + queries
├── frontend/
│   ├── index.html
│   ├── public/images/            # Product photos
│   └── src/
│       ├── main.js               # App bootstrap (Vue + BootstrapVueNext)
│       ├── App.vue               # Page layout + session/products init
│       ├── session.js            # Global reactive user session
│       ├── api/                  # Axios instance + one module per resource
│       ├── composables/          # useCart, useProducts, useUi, useToast (shared state)
│       ├── components/           # UI sections, drawers, modals, forms
│       ├── content/pages.js      # Static text for legal/info pages
│       ├── utils/format.js       # it-IT price & date formatting
│       └── index.css             # Custom design system
└── database/
    ├── schema.sql                # Database + tables
    └── seed.sql                  # Menu products and restaurant locations
```

---

##  Database schema

| Table                    | Purpose                                                    |
| ------------------------ | ---------------------------------------------------------- |
| `users`                  | Registered customers (unique email, bcrypt hash)           |
| `products`               | Menu items: name, description, price, category, image, allergens |
| `orders`                 | One row per order: user, total, status, timestamp          |
| `order_items`            | Order lines with quantity and the **unit price at the time of purchase** |
| `locations`              | Restaurants with address, city, postal code, opening hours |
| `newsletter_subscribers` | Unique newsletter emails                                   |
| `messages`               | Contact and job application messages (`ENUM('contact','job')`) |

Relationships: `orders.user_id → users.id` (RESTRICT), `order_items.order_id → orders.id` (CASCADE), `order_items.product_id → products.id` (RESTRICT).

---

##  API reference

Base URL: `http://localhost:3000/api`

| Method | Endpoint            | Auth | Rate limit   | Description                                   |
| ------ | ------------------- | :--: | ------------ | --------------------------------------------- |
| GET    | `/health`           |  –   | –            | Health check                                  |
| POST   | `/auth/register`    |  –   | 20 / hour    | Create an account `{ name, email, password }` |
| POST   | `/auth/login`       |  –   | 10 / 15 min  | Log in and set the session cookie `{ email, password }` |
| GET    | `/auth/me`          |  yes  | –            | Current user                                  |
| POST   | `/auth/logout`      |  –   | –            | Clear the session cookie                      |
| GET    | `/products`         |  –   | –            | All products                                  |
| GET    | `/products/:id`     |  –   | –            | Single product                                |
| POST   | `/orders`           |  yes  | –            | Create an order `{ items: [{ productId, quantity }] }` |
| GET    | `/orders`           |  yes  | –            | The user's orders with their line items       |
| GET    | `/locations?q=`     |  –   | –            | Search by city (partial) or postal code (prefix); empty `q` returns all |
| POST   | `/newsletter`       |  –   | 10 / hour    | Subscribe `{ email }`                         |
| POST   | `/messages`         |  –   | 5 / hour     | Send a message `{ type: "contact" \| "job", name, email, message }` |

<details>
<summary>Example: create an order</summary>

```http
POST /api/orders
Cookie: token=<jwt>
Content-Type: application/json

{
  "items": [
    { "productId": 1, "quantity": 2 },
    { "productId": 6, "quantity": 1 }
  ]
}
```

```json
{ "id": 42, "total": "31.30" }
```

Order rules: quantities are integers from 1 to 20, the same product can't appear twice, and every product must exist.
</details>

---

##  Getting started

### Prerequisites
- **Node.js 20+**
- **MySQL 8** (or MariaDB)
- npm

### 1. Clone the repository
```bash
git clone <repository-url>
cd braci-webapp
```

### 2. Set up the database
```bash
mysql -u root -p < database/schema.sql
mysql -u root -p < database/seed.sql
```
### 3. Configure and start the backend
```bash
cd backend
cp .env.example .env
npm install
npm run dev        # or: npm start
```

Fill in `backend/.env`:

| Variable       | Description                                  | Example                  |
| -------------- | -------------------------------------------- | ------------------------ |
| `PORT`         | API port                                     | `3000`                   |
| `DB_HOST`      | MySQL host                                   | `localhost`              |
| `DB_PORT`      | MySQL port                                   | `3306`                   |
| `DB_USER`      | MySQL user                                   | `root`                   |
| `DB_PASSWORD`  | MySQL password                               |                          |
| `DB_NAME`      | Database name                                | `webapp_db`              |
| `JWT_SECRET`   | **Required.** A long random string used to sign tokens | `openssl rand -hex 32` |
| `FRONTEND_URL` | Allowed CORS origin                          | `http://localhost:5173`  |

Set `NODE_ENV=production` when deploying over HTTPS so the cookie is sent with the `secure` flag.

### 4. Configure and start the frontend
```bash
cd ../frontend
cp .env.example .env     # VITE_API_URL=http://localhost:3000/api
npm install
npm run dev
```

Open **http://localhost:5173** 

### Production build
```bash
cd frontend
npm run build      # outputs to dist/
npm run preview    # serves the build locally
```

---

##  Security notes

- Passwords are hashed with **bcrypt** (10 salt rounds) and never returned by the API
- The JWT lives in an **httpOnly** cookie, so page scripts can't read it, which limits the damage from XSS
- `SameSite=lax` plus a CORS allow-list help protect against CSRF
- Login answers "invalid credentials" whether the email or the password is wrong, so it doesn't reveal which emails are registered
- Order totals are **always calculated on the server**
- Every query uses placeholders, and user search input is escaped

---

##  Possible improvements

- Automated tests (Jest / Supertest for the API, Vitest for the frontend)
- Admin dashboard to manage products, orders and messages
- Order status updates (pending → preparing → ready)
- Online payments (e.g. a Stripe test mode)
- Docker Compose setup for a one-command start
- English translation (the UI is currently in Italian)

---

##  Author

**[Brescia Andrea]** — start2impact student


---

##  License

Made for learning as part of the **start2impact** program. Hero and section images come from [Unsplash](https://unsplash.com).
