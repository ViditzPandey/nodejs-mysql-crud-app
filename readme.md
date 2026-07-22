# Node.js MySQL CRUD App

A server-rendered CRUD (Create, Read, Update, Delete) application built with **Node.js**, **Express.js**, **EJS**, and **MySQL**. This project demonstrates how to connect a Node.js backend with a MySQL database to perform database operations through a simple user management system.

> 🚀 Built as part of my **#100DaysOfCode** challenge (Day 30).

---

## ✨ Features

- 🏠 Home page displaying the total number of users
- ➕ Create a new user
- 👥 View all users
- ✏️ Update a user's username
- 🗑️ Delete a user
- 🔒 Password verification before updating or deleting a user
- 🆔 UUID-based unique user IDs
- 🎲 Generate dummy users using Faker.js
- 📝 Server-side rendering using EJS
- 🔄 Method Override support for PATCH and DELETE requests

---

## 🛠️ Tech Stack

### Backend
- Node.js
- Express.js

### Database
- MySQL
- mysql2

### Frontend
- EJS
- HTML
- CSS

### Other Packages
- Faker.js
- UUID
- Method Override

---

## 📂 Project Structure

```
.
├── views/
│   ├── home.ejs
│   ├── showUsers.ejs
│   ├── new.ejs
│   ├── edit.ejs
│   └── delete.ejs
│
├── schema.sql
├── index.js
├── package.json
└── README.md
```

---

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/your-username/nodejs-mysql-crud-app.git
```

### 2. Navigate to the project

```bash
cd nodejs-mysql-crud-app
```

### 3. Install dependencies

```bash
npm install
```

### 4. Create the MySQL database

Create a database named:

```sql
instagram
```

Then execute your `schema.sql` file.

---

### 5. Update database credentials

Modify the connection settings in `index.js`.

```javascript
const connection = mysql.createConnection({
    host: "localhost",
    user: "your_username",
    password: "your_password",
    database: "instagram"
});
```

---

### 6. Start the server

```bash
node index.js
```

or

```bash
nodemon index.js
```

Open your browser and visit:

```
http://localhost:3000
```

---

## 📌 Routes

| Method | Route | Description |
|---------|-------|-------------|
| GET | `/` | Home page |
| GET | `/user` | View all users |
| GET | `/user/new` | Create user form |
| POST | `/user/new` | Add new user |
| GET | `/user/:id/edit` | Edit user form |
| PATCH | `/user/:id` | Update username |
| GET | `/user/:id/delete` | Delete confirmation page |
| DELETE | `/user/:id` | Delete user |

---

## 📚 What I Learned

Through this project, I learned how to:

- Connect Node.js with MySQL
- Perform CRUD operations using SQL
- Build server-rendered applications with Express and EJS
- Handle form submissions
- Use Method Override for PATCH and DELETE requests
- Generate UUIDs for unique identifiers
- Create dummy data using Faker.js
- Debug SQL queries and database connection issues
- Organize backend routes and database interactions

---

## 🚧 Future Improvements

- Hash passwords using **bcrypt**
- Use parameterized queries to prevent SQL injection
- Add input validation
- Improve UI/UX
- Implement authentication and sessions
- Follow the MVC architecture
- Add pagination and search functionality
- Deploy the application

---

## 🤝 Contributing

Contributions, suggestions, and feedback are welcome.

Feel free to fork this repository and submit a pull request.

---

## 📬 Connect With Me

If you have any feedback or suggestions, feel free to connect with me on LinkedIn or explore more of my projects on GitHub.

---

## ⭐ Support

If you found this project helpful, consider giving it a ⭐ on GitHub!