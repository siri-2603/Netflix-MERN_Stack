# Database Connection (`db.js`)

## 1. Overview

The `db.js` file is responsible for establishing a connection between the backend application and the MongoDB database. It uses **Mongoose** to connect the application with the database before the server starts accepting requests.

---

## 2. Purpose

- Connect the application to MongoDB.
- Read the database connection string from the `.env` file.
- Handle connection errors.
- Export the connection function for use in `server.js`.

---

## 3. Technologies Used

| Technology | Purpose |
|------------|---------|
| **MongoDB** | Stores application data. |
| **Mongoose** | Connects Node.js with MongoDB. |
| **dotenv** | Provides the MongoDB connection string through environment variables. |

---

# 4. Code Explanation

### Importing Mongoose

```javascript
import mongoose from "mongoose";
```

Imports the Mongoose library, which is used to communicate with MongoDB.

---

### Creating the Connection Function

```javascript
const connectDB = async () => {
```

Creates an asynchronous function that handles the database connection.

---

### Connecting to MongoDB

```javascript
const conn = await mongoose.connect(process.env.MONGO_URI);
```

Connects to MongoDB using the connection string stored in the `.env` file.

Using `await` ensures the application waits until the connection is established.

---

### Logging the Connection

```javascript
console.log(`MongoDB Connected : ${conn.connection.host}`);
```

Displays the database host in the terminal after a successful connection.

Example:

```text
MongoDB Connected : cluster0.mongodb.net
```

---

### Handling Errors

```javascript
catch(error) {
    console.error(error);
    process.exit(1);
}
```

If the connection fails:

- The error is displayed in the terminal.
- The application stops running using `process.exit(1)`.

This prevents the server from running without a database connection.

---

### Exporting the Function

```javascript
export default connectDB;
```

Exports the connection function so it can be imported and called in `server.js`.

---

# 5. Technical Concepts

### MongoDB

MongoDB is a NoSQL database that stores data in collections and documents instead of tables and rows.

---

### Mongoose

Mongoose is an ODM (Object Data Modeling) library that simplifies working with MongoDB by providing schemas, models, and built-in database methods.

---

### Environment Variables

Environment variables store sensitive information such as the MongoDB connection string outside the source code.

Example:

```env
MONGO_URI=your_connection_string
```

---

### Async/Await

`async` and `await` are used to handle asynchronous operations in a cleaner way. Here, they ensure the application waits for the database connection before continuing.

---

# 6. Execution Flow

```text
Application Starts
        │
        ▼
Call connectDB()
        │
        ▼
Read MONGO_URI
        │
        ▼
Connect to MongoDB
        │
   ┌────┴────┐
   │         │
Success    Failure
   │         │
   ▼         ▼
Start App  Stop Server
```

---

# 7. Best Practices

- Store the connection string in the `.env` file.
- Keep database logic in a separate file.
- Always handle connection errors.
- Stop the server if the database connection fails.

---

# 8. Summary

The `db.js` file manages the MongoDB connection for the application. It connects to the database using Mongoose, handles connection errors, and exports the connection function so it can be used when the server starts.