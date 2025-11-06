## Client Portal (React + Vite) with Express API (Node.js + MongoDB)

### Description
Client Portal is a simple full‑stack application with a React frontend (Vite) and an Express/MongoDB backend. It provides user signup and login, password hashing with bcrypt, CORS‑enabled API, and a minimal dashboard that persists the logged‑in user in localStorage.

### Features
- **User authentication**: Signup and login endpoints with hashed passwords
- **React Router**: Routes for Signup, Login, and Dashboard
- **Bootstrap UI**: Clean, responsive forms and layout
- **API integration**: Client communicates with server via a configurable base URL
- **MongoDB**: Data persistence via Mongoose
- **Environment‑based config**: `.env` for server, `VITE_` vars for client

### Tech Stack
- **Frontend**: React 19, Vite 6, React Router, Bootstrap
- **Backend**: Node.js, Express 5, Mongoose 8, bcryptjs, CORS, dotenv
- **Database**: MongoDB

### Folder Structure
```
ReactJS/
├─ client-portal/           # React app (Vite)
│  ├─ src/
│  │  ├─ App.jsx
│  │  └─ components/
│  │     ├─ Signup.jsx
│  │     ├─ Login.jsx
│  │     └─ Dashboard.jsx
│  ├─ index.html
│  ├─ package.json
│  └─ vite.config.js
└─ server/                  # Express API
   ├─ index.js
   └─ package.json
```

### Prerequisites
- Node.js 18+
- MongoDB running locally or a hosted MongoDB URI

### Installation
1) Install dependencies in both projects:
```bash
cd server && npm install
cd ../client-portal && npm install
```

2) Create environment files (see examples below):
- `server/.env`
- `client-portal/.env`

### Environment Variables

Create `server/.env` with:
```bash
MONGO_URI=mongodb://127.0.0.1:27017/clientportal
PORT=3001
```

Create `client-portal/.env` with:
```bash
VITE_API_BASE_URL=http://localhost:3001
```

An example file for both (do not commit real secrets):
```bash
# .env.example (place at repo root or copy into each project as needed)

# Server environment variables (place in server/.env)
MONGO_URI=your-mongodb-uri
PORT=3001

# Client (Vite) environment variables (place in client-portal/.env)
VITE_API_BASE_URL=http://localhost:3001
```

### Development
Run API and client in two terminals:
```bash
# Terminal 1
cd server
npm run start

# Terminal 2
cd client-portal
npm run dev
```
- API: http://localhost:3001
- Client: Vite dev server output (typically http://localhost:5173)

### Production Build
```bash
cd client-portal
npm run build   # outputs to client-portal/dist
```
Serve the built frontend with your preferred static host. The backend runs with:
```bash
cd server
node index.js
```

### How the app works
- Signup sends POST `/signup` to the API, creating a user (hashed password)
- Login sends POST `/login` and stores user info in `localStorage`
- Dashboard reads `localStorage` and offers logout

### Security and Configuration
- The server loads config via `dotenv` and no longer hard‑codes the MongoDB URI or port
- The client reads the API base URL from `import.meta.env.VITE_API_BASE_URL`
- `.env` files are ignored by Git via `.gitignore`

### License
MIT

### GitHub Setup
After verifying everything runs locally, initialize the repo and push:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```

