# Node.js User API

I built a simple REST API to manage users (create, read, update, delete) using Express and MongoDB.

What I made
- I created a server in `index.js` that mounts the routes at `/api/users`.
- I added route definitions in `routes/userRoutes.js` and handlers in `controllers/userController.js`.
- I defined the `User` model in `models/user.js` (fields: name, email, age) and connect to MongoDB with `config/db.js`.

Quick start
1. Create a `.env` file with `MONGO_URI=your_mongo_connection_string`.
2. Install dependencies:

```bash
npm install
```

3. Start the app:

```bash
npm start
```

Endpoints (base `/api/users`): `POST`, `GET`, `GET /:id`, `PUT /:id`, `DELETE /:id`.

That's it — my simple API is ready to run.
