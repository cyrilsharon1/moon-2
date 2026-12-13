# MongoDB Atlas User REST API

## Start the project

1. From this folder, run `npm install`.
2. Put your MongoDB Atlas connection string in `config/.env` as `MONGO_URI`, including a database name.
3. In Atlas, allow your current IP address in the project's Network Access settings and create a database user with access to the database.
4. Start the API with `npm start` (or `npm run dev` while developing).

The server connects to MongoDB Atlas before it starts listening on port 3000.
The database is created by MongoDB when the first user is saved.

## Postman requests

Use `http://localhost:3000` as the base URL. For POST and PUT, choose **Body → raw → JSON**.

| Method | URL | Purpose |
| --- | --- | --- |
| GET | `/api/users` | Return all users |
| POST | `/api/users` | Create a user |
| PUT | `/api/users/<id>` | Update a user by ID |
| DELETE | `/api/users/<id>` | Delete a user by ID |

Example POST body:

```json
{
  "name": "Ada Lovelace",
  "email": "ada@example.com",
  "age": 36
}
```

The `name` and `email` fields are required, and email addresses must be unique.
Use the `_id` returned by POST or GET in the PUT and DELETE URLs. Keep
`config/.env` private; it is ignored by Git.
