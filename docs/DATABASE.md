# Database and Environment Configuration

TaskFlow uses MongoDB through Mongoose. No manual collection creation is required: MongoDB collections are created automatically when the first user or task document is saved.

## MongoDB Atlas

1. Create a MongoDB Atlas cluster and a database user.
2. In Network Access, allow the IP address used by the development machine. Avoid `0.0.0.0/0` except for temporary controlled testing.
3. Copy the Node.js connection string and place it in the root `.env` file as `MONGODB_URI`.
4. Replace the username, password, cluster host, and database name placeholders. URL-encode special characters in the password.

## Backend `.env`

```env
PORT=5001
MONGODB_URI=mongodb+srv://<db_user>:<db_password>@<cluster-host>/<database>?retryWrites=true&w=majority
JWT_SECRET=<unique-random-secret-at-least-32-characters>
JWT_EXPIRES_IN=7d
CLIENT_ORIGIN=http://localhost:5173
```

Generate a JWT secret with:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

## Frontend `frontend/.env`

```env
VITE_API_URL=http://localhost:5001/api
```

Restart the development servers after changing environment variables. The API checks for a sufficiently long JWT secret at startup and exits if it is missing.

## Collections

- `users`: name, normalized unique email, bcrypt password hash, timestamps.
- `tasks`: owning user reference, title, description, completion flag, optional due date, timestamps.

Every task query includes the authenticated user's ID, preventing users from reading or modifying another account's tasks.
