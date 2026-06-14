# 📝 BlogApp

A RESTful Blog API built with **Express.js** and **Sequelize ORM**, using **MySQL** as the database. The app supports user authentication (signup/login), user profile updates, and full CRUD operations on blog posts with ownership-based authorization.

---

## 🚀 Tech Stack

| Technology   | Purpose              |
| ------------ | -------------------- |
| Node.js      | Runtime environment  |
| Express 5    | Web framework        |
| Sequelize 6  | ORM for MySQL        |
| MySQL2       | Database driver      |

---

## 📁 Project Structure

```
├── index.js                          # App entry point
├── package.json
├── .gitIgnore
└── src/
    ├── bootstrap.js                  # Server config, routes, DB init
    ├── DB/
    │   ├── connection.js             # Sequelize instance & sync
    │   └── models/
    │       ├── userModel/
    │       │   └── userModels.js     # User model definition
    │       └── blogModel/
    │           └── blogModels.js     # Blog model definition & associations
    ├── modules/
    │   ├── authModules/
    │   │   ├── auth.controller.js    # Auth routes (signup, login)
    │   │   └── auth.services.js      # Auth business logic
    │   ├── blogModules/
    │   │   ├── blog.controller.js    # Blog routes (CRUD)
    │   │   └── blog.services.js      # Blog business logic
    │   └── userModule/
    │       ├── user.controller.js    # User routes (update)
    │       └── user.services.js      # User business logic
    └── utils/
        ├── exception.js              # Custom error classes (NotFound, Unauthorized)
        └── successHandler.js         # Standardized success response helper
```

---

## 📦 Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/MahmoudElmasrrrrry/BlogApp.git
   cd BlogApp
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up MySQL**

   Make sure MySQL is running locally and create the database:

   ```sql
   CREATE DATABASE blogApp;
   ```

   > The app connects to MySQL with `root` / `root` on `localhost` by default. You can update credentials in `src/DB/connection.js`.

4. **Start the server**

   ```bash
   npm start
   ```

   The server will start on **http://localhost:3000** with `--watch` mode enabled (auto-restart on file changes).

---

## 🗃️ Database Models

### User

| Field       | Type    | Constraints                           |
| ----------- | ------- | ------------------------------------- |
| `id`        | INTEGER | Primary Key, Auto Increment           |
| `firstName` | STRING  | Required                              |
| `lastName`  | STRING  | Required                              |
| `email`     | STRING  | Unique, Must be a valid email         |
| `password`  | STRING  | Required                              |
| `age`       | INTEGER | Must be between 18 and 50             |

### Blog

| Field    | Type    | Constraints                 |
| -------- | ------- | --------------------------- |
| `id`     | INTEGER | Primary Key, Auto Increment |
| `title`  | STRING  | Required                    |
| `body`   | STRING  | Optional                    |
| `userId` | INTEGER | Foreign Key → User          |

### Relationships

- A **User** has many **Blogs** (`hasMany`)
- A **Blog** belongs to a **User** (`belongsTo`)
- On user update/delete, related blogs are **cascaded**

---

## 📡 API Endpoints

### Auth — `/auth`

| Method | Endpoint  | Description              | Body                                                      |
| ------ | --------- | ------------------------ | --------------------------------------------------------- |
| POST   | `/signup` | Register a new user      | `{ firstName, lastName, email, password, age }`           |
| POST   | `/login`  | Login with credentials   | `{ email, password }`                                     |

### User — `/user`

| Method | Endpoint       | Description         | Body                               |
| ------ | -------------- | ------------------- | ---------------------------------- |
| PATCH  | `/update/:id`  | Update user profile | `{ firstName, lastName, age }`     |

### Blog — `/blog`

| Method | Endpoint            | Description                  | Body                            |
| ------ | ------------------- | ---------------------------- | ------------------------------- |
| POST   | `/createBlog`       | Create a new blog post       | `{ title, body, userId }`      |
| PATCH  | `/updateBlog/:id`   | Update a blog (owner only)   | `{ title, body, userId }`      |
| DELETE | `/deleteBlog/:id`   | Delete a blog (owner only)   | `{ userId }`                   |

---

## 🔒 Error Handling

The app uses a global error handler middleware and custom exception classes:

- **`notFound`** — Returns `404` when a resource is not found
- **`unAuthoraized`** — Returns `401` when the user is not the owner of the resource

Error responses follow a consistent format:

```json
{
  "errMsg": "error message",
  "status": 404,
  "stack": "..."
}
```

Success responses use a standardized helper:

```json
{
  "status": 200,
  "data": { ... },
  "msg": "Done"
}
```

---

## 📜 Scripts

| Script        | Command                    | Description                         |
| ------------- | -------------------------- | ----------------------------------- |
| `npm start`   | `node --watch index.js`    | Start server with auto-restart      |
| `npm test`    | —                          | Not configured yet                  |

---

## 📌 Notes

- The project uses **ES Modules** (`"type": "module"` in `package.json`).
- Blog update and delete operations verify **ownership** — only the user who created the blog can modify or remove it.
- Database sync is set to `{ alter: false, force: false }` so existing tables are preserved on startup.

---

## 📄 License

ISC
