# LAB 4: Full-stack integration

**Student:** SACI Zhour

**GitHub repo:** https://github.com/Z034/ecommerce--store.git (frontend at the root, backend in [`backend`](backend))

## Application: Starry Gallery

Starry Gallery is an online art store that sells museum-quality reproductions of famous paintings in vintage frames, with a design inspired by *The Starry Night*. This lab connects the frontend and the backend built in the previous labs into one working full-stack application.

```
React + Redux (Vite)  --Axios, JSON-->  Express REST API  --Mongoose-->  MongoDB
   localhost:5173                          localhost:3000
```


## Integration

| Task | Implementation |
|---|---|
| Connect React to the API | One Axios instance in `src/api/client.js`, with the API address in the `VITE_API_URL` variable and a 10 second timeout |
| Display products from MongoDB | `fetchProducts` async thunk in `productsSlice.js`. `products.js` was removed, and the components now use the API fields (`_id`, `name`, `imageUrl`) |
| Registration and login | `AuthModal` and `authSlice.js`. After registering, the user is logged in automatically |
| JWT authentication | The token is saved in `localStorage`, and an Axios request interceptor adds `Authorization: Bearer <token>` to every request |
| CRUD from the website | `ProductFormModal` (add and edit), delete button with confirmation. The buttons appear only for a logged-in user |
| Loading and errors | Loading text, an error message with a **Try again** button, and readable messages for network errors, timeouts, 400, 401, 409 and 429 |
| Full-stack tests | Tests of every operation from the interface, with proof in the Network tab and MongoDB Compass |

### How the frontend and backend communicate

- `src/api/productsApi.js` and `src/api/authApi.js` contain one function per API endpoint, and `client.js` converts any error into a readable message.
- Redux async thunks (`createAsyncThunk`) call these functions and produce `pending`, `fulfilled` and `rejected` states, which the components use to show loading, error or data.
- A create, update or delete changes the list in Redux **only after the server confirms**, so the screen always matches the database.
- The cart and the favorites also react to product deletion and edits (they use the same actions), so they never keep a painting that no longer exists.
- CORS: the backend only accepts requests from the origin in `CLIENT_ORIGIN` (the Vite dev server).

### Redux state

```js
{
  products:  { items: [], status: "idle | loading | succeeded | failed", error: null },
  auth:      { user: null, status: "idle", error: null },
  cart:      { items: [{ _id, name, artist, year, price, imageUrl, quantity }] },
  favorites: { ids: [/* product ids */] }
}
```

The cart and the favorites are saved in `localStorage`. The products always come fresh from the API.

### JWT authentication flow

1. The user registers or logs in. The frontend calls `/api/auth/register` or `/api/auth/login`.
2. The backend hashes the password with bcrypt, checks the credentials, and returns a JWT signed with `JWT_SECRET`. It expires after one hour.
3. The frontend saves the token and the user (name and email) in `localStorage`, so a refresh keeps the session.
4. The Axios interceptor sends the token with every request. The backend middleware verifies it and returns `401 Unauthorized` if it is missing, invalid or expired.
5. Reading products is public. Creating, updating and deleting require a valid token, so the add, edit and delete buttons appear only after login.
6. Logging out removes the token and the user from `localStorage`.

## API endpoints and access

| Method | Endpoint | Purpose | Access |
|---|---|---|---|
| POST | /api/auth/register | Register a new user | Public |
| POST | /api/auth/login | Log in and receive a JWT | Public (5 requests per 15 min per IP) |
| GET | /api/products | Retrieve all products | Public |
| GET | /api/products/:id | Retrieve one product | Public |
| POST | /api/products | Create a product | Token required |
| PUT | /api/products/:id | Update a product | Token required |
| DELETE | /api/products/:id | Delete a product | Token required |

All `/api` routes are limited to 100 requests per 15 minutes per IP.

## Database models

- **Product:** name, description, price, category, imageUrl, stock, and the optional artist and year
- **User:** name, unique email, and passwordHash (a bcrypt hash, hidden from queries by default)

## Technologies used

**Frontend:** React 19, JSX, Vite, Redux Toolkit, React-Redux, Axios, lucide-react, CSS
**Backend:** Node.js, Express.js, MongoDB with Mongoose, bcryptjs, jsonwebtoken, express-rate-limit, cors, dotenv
**Tools:** Visual Studio Code, Thunder Client, MongoDB Compass, Chrome DevTools, Git and GitHub

## Install and run

Requirements: Node.js 18.11 or newer, and MongoDB (local or Atlas).

```bash
git clone https://github.com/Z034/ecommerce--store.git
cd ecommerce--store
```

**1. Backend** (terminal 1)

```bash
cd backend
npm install
cp .env.example .env
npm run seed
npm run dev               # API on http://localhost:3000
```

**2. Frontend** (terminal 2, at the project root)

```bash
npm install
cp .env.example .env
npm run dev               # store on http://localhost:5173
```

## MongoDB and environment variables

**Backend** (`backend/.env`):

```
PORT=3000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=replace_with_a_local_secret
CLIENT_ORIGIN=http://localhost:5173
GOOGLE_CLIENT_ID=your_google_oauth_client_id
```

**Frontend** (`.env` at the root):

```
VITE_API_URL=http://localhost:3000/api
```

- **Local MongoDB:** install MongoDB Community Server and use `MONGODB_URI=mongodb://127.0.0.1:27017/starry-gallery`.
- **MongoDB Atlas:** create a free cluster and a database user, allow your IP in Network Access, and copy the connection string (Connect, Drivers) with the database name `starry-gallery` before the `?`.
- **JWT_SECRET:** a long random string, for example `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`.
- The frontend must run on port 5173 to match `CLIENT_ORIGIN`, otherwise the browser blocks the requests (CORS).
- **Security:** the `.env` files are excluded by `.gitignore`. Only the `.env.example` files, with placeholders, are committed.

## Tests and screenshots

Full-stack screenshots are in `screenshots/`, and the API tests (Thunder Client) are in `backend/screenshots/`.
