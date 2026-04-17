# 🎬 Yewtoob — YouTube Clone

A full-stack YouTube-inspired web app built with **HTML, CSS, Vanilla JS, Node.js, Express, and MongoDB**.

---

## 📁 Project Structure

```
yewtoob/
├── frontend/
│   ├── index.html       ← Home page
│   ├── watch.html       ← Video player page
│   ├── search.html      ← Search results
│   ├── upload.html      ← Upload a video
│   ├── login.html       ← Login / Register
│   ├── profile.html     ← User profile
│   ├── style.css        ← All styles
│   └── shared.js        ← Shared JS utilities (API, auth, components)
│
└── backend/
    ├── server.js        ← Express app entry point
    ├── seed.js          ← Sample data seeder
    ├── .env             ← Environment variables
    ├── package.json
    ├── middleware/
    │   └── auth.js      ← JWT middleware
    ├── models/
    │   ├── User.js
    │   ├── Video.js
    │   └── Comment.js
    ├── controllers/
    │   ├── authController.js
    │   ├── videoController.js
    │   └── commentController.js
    └── routes/
        ├── auth.js
        ├── videos.js
        └── comments.js
```

---

## ⚙️ Setup Instructions

### Step 1 — Prerequisites

Make sure you have installed:
- [Node.js](https://nodejs.org/) (v18 or later)
- [MongoDB](https://www.mongodb.com/try/download/community) (local) OR a free [MongoDB Atlas](https://www.mongodb.com/atlas) cloud cluster

---

### Step 2 — Install backend dependencies

```bash
cd yewtoob/backend
npm install
```

---

### Step 3 — Configure environment

Open `backend/.env` and set your MongoDB URI:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/yewtoob
JWT_SECRET=yewtoob_super_secret_key_2024
```

For **MongoDB Atlas**, replace the URI with your connection string:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/yewtoob
```

---

### Step 4 — Seed sample data

```bash
cd backend
node seed.js
```

This inserts 8 sample videos and 5 sample comments.

---

### Step 5 — Start the backend

```bash
npm run dev     # uses nodemon (auto-restarts on change)
# OR
npm start       # plain node
```

You should see:
```
✅ Connected to MongoDB
🚀 Server running on http://localhost:5000
```

---

### Step 6 — Open the frontend

Simply open `frontend/index.html` in your browser.

> **Recommended:** Use the [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) VS Code extension to avoid CORS issues with `file://` protocol.

Or serve it with:
```bash
npx serve frontend
```

---

## 🔌 API Routes Reference

### Auth
| Method | Route               | Description        | Auth? |
|--------|---------------------|--------------------|-------|
| POST   | `/api/auth/register`| Register new user  | No    |
| POST   | `/api/auth/login`   | Login              | No    |
| GET    | `/api/auth/profile` | Get own profile    | Yes   |

### Videos
| Method | Route                  | Description             | Auth? |
|--------|------------------------|-------------------------|-------|
| GET    | `/api/videos`          | Get all videos          | No    |
| GET    | `/api/videos/:id`      | Get one video (+ view)  | No    |
| POST   | `/api/videos`          | Upload video            | Yes   |
| GET    | `/api/videos/search?q=`| Search videos           | No    |
| PUT    | `/api/videos/:id/like` | Like a video            | No    |

### Comments
| Method | Route                    | Description         | Auth? |
|--------|--------------------------|---------------------|-------|
| GET    | `/api/comments/:videoId` | Get video comments  | No    |
| POST   | `/api/comments`          | Post a comment      | No    |

---

## 🧪 Testing APIs with curl

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","email":"test@test.com","password":"123456"}'

# Get all videos
curl http://localhost:5000/api/videos

# Search
curl "http://localhost:5000/api/videos/search?q=javascript"

# Post a comment
curl -X POST http://localhost:5000/api/comments \
  -H "Content-Type: application/json" \
  -d '{"videoId":"<ID_HERE>","username":"ravi","text":"Great video!"}'
```

---

## 🚀 Deployment

### Backend → Render (Free)

1. Push the `backend/` folder to a GitHub repo
2. Go to [render.com](https://render.com) → New → Web Service
3. Connect your repo, set:
   - **Build command:** `npm install`
   - **Start command:** `node server.js`
4. Add environment variables in the Render dashboard:
   - `MONGODB_URI` → your Atlas connection string
   - `JWT_SECRET` → any long random string
5. Deploy — you get a URL like `https://yewtoob-api.onrender.com`

### Frontend → Netlify (Free)

1. Go to [netlify.com](https://netlify.com) → New site from Git
2. Select your repo, set publish directory to `frontend/`
3. In `shared.js`, update the API URL to your Render URL:
   ```js
   const API = 'https://yewtoob-api.onrender.com/api';
   ```
4. Deploy → Netlify gives you a free `.netlify.app` URL

---

## 🎓 Viva Explanation Guide

### Q: What is this project?
**A:** Yewtoob is a full-stack YouTube clone. It has a frontend (HTML, CSS, JavaScript) and a backend (Node.js + Express) that talks to a MongoDB database. Users can watch videos, search, upload, register/login, and comment.

### Q: What is Express.js?
**A:** Express is a minimal web framework for Node.js. It lets us define API routes (like `/api/videos`) that the frontend can call using `fetch()`.

### Q: What is MongoDB/Mongoose?
**A:** MongoDB is a NoSQL database that stores data as JSON-like documents. Mongoose is a library that gives us schemas and models to structure that data cleanly in Node.js.

### Q: What is a REST API?
**A:** REST API is a way for the frontend and backend to communicate using HTTP methods: GET (read), POST (create), PUT (update), DELETE (remove). Each URL is called an "endpoint".

### Q: How does login work?
**A:** When a user logs in, the backend verifies their password using bcrypt, then creates a JWT (JSON Web Token) — a signed token that proves who the user is. The frontend stores this token in localStorage and sends it with every protected request in the Authorization header.

### Q: What is JWT?
**A:** JSON Web Token. It's a secure string that contains user info (like their ID and username), signed by the server. It lets the server verify requests without storing session data. Think of it like a signed ID card.

### Q: How does search work?
**A:** The frontend sends `GET /api/videos/search?q=keyword`. The backend uses a MongoDB `$regex` query to find videos where the title, description, or channel name contains that keyword (case-insensitive).

### Q: What is bcrypt?
**A:** A library for hashing passwords. Instead of storing the actual password, we store a hash. When the user logs in, we hash their input and compare it to the stored hash.

### Q: What is CORS?
**A:** Cross-Origin Resource Sharing. It's a browser security rule that blocks requests from a different domain/port. We use the `cors` npm package in Express to allow the frontend (e.g., localhost:5500) to call our backend (localhost:5000).

### Q: How does the animated category bar work?
**A:** JavaScript tracks which category button is active, then moves a highlighted `<div>` (the "pill") using CSS `position: absolute` and `left/width` properties. CSS transitions make the movement smooth.

### Q: What is a Mongoose model?
**A:** A model is a JavaScript class created from a schema. The schema defines the shape of documents (fields, types, validation). The model lets us do database operations like `Video.find()`, `Video.create()`, `Video.findById()`.

---

## 🛠 Tech Stack Summary

| Layer       | Technology              |
|-------------|-------------------------|
| Frontend    | HTML5, CSS3, Vanilla JS |
| Backend     | Node.js, Express.js     |
| Database    | MongoDB (Mongoose ODM)  |
| Auth        | JWT + bcryptjs          |
| Deployment  | Render (BE), Netlify (FE)|

---

## 📝 Features Checklist

- [x] Home page with video grid
- [x] Animated category filter bar
- [x] Collapsible sidebar with navigation
- [x] Video watch page with HTML5 player
- [x] Like button with API call
- [x] Comments section (post + view)
- [x] Search page with full-text results
- [x] Upload video form
- [x] Login / Register with JWT auth
- [x] Profile page (my videos + continue watching)
- [x] Skeleton loaders
- [x] Toast notifications
- [x] Continue Watching (localStorage)
- [x] Responsive design
- [x] MongoDB seed data
- [x] REST API with all CRUD operations
