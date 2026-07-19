# Server (`server.js`)

## 1. Overview

The `server.js` file is the entry point of the backend application. It is responsible for initializing the Express server, establishing the database connection, configuring middleware, registering API routes, serving the frontend in production, handling application errors, and starting the server.

Every incoming request to the backend first reaches this file before being processed by the appropriate route and controller.

---

## 2. Purpose

The primary responsibilities of `server.js` are:

- Initialize the Express application.
- Load environment variables.
- Establish the MongoDB connection.
- Configure global middleware.
- Register application routes.
- Serve the React frontend in production.
- Handle application-wide errors.
- Start the backend server.

---

## 3. Technologies Used

| Technology | Purpose |
|------------|---------|
| **Node.js** | JavaScript runtime used to execute backend code. |
| **Express.js** | Web framework used to build REST APIs and manage routing. |
| **Cookie Parser** | Parses cookies sent by the client and makes them accessible through `req.cookies`. |
| **dotenv** | Loads environment variables from the `.env` file into the application. |
| **Path** | Provides utilities for working with file and directory paths across operating systems. |
| **MongoDB** | NoSQL database used to store application data. |
| **Mongoose** | Object Data Modeling (ODM) library used to interact with MongoDB. |

---

# 4. Code Explanation

## 4.1 Importing Dependencies

```javascript
import express from 'express';
import cookieParser from 'cookie-parser';
import { errorHandler, notFound } from './Middleware/errorMiddleware.js';
import userRouter from './routes/userRoutes.js';
import listRouter from './routes/listRoutes.js';
import path from 'path';

import dotenv from 'dotenv';
```

The application begins by importing all required packages and custom modules.

- **Express** creates the backend server and manages HTTP requests.
- **Cookie Parser** extracts cookies from incoming requests.
- **errorMiddleware** contains centralized error handling functions.
- **userRouter** manages all user-related endpoints.
- **listRouter** manages watchlist or list-related endpoints.
- **Path** helps locate files regardless of the operating system.
- **dotenv** loads environment variables from the `.env` file.

Separating routes and middleware into different files keeps the project modular and easier to maintain.

---

## 4.2 Loading Environment Variables

```javascript
dotenv.config();
```

The `dotenv` package loads configuration values stored in the `.env` file into `process.env`.

Typical environment variables include:

```env
PORT=5000
MONGO_URI=your_database_url
JWT_SECRET=your_secret_key
NODE_ENV=development
```

Keeping sensitive information outside the source code improves security and allows different configurations for development, testing, and production environments.

---

## 4.3 Database Connection

```javascript
import connectDB from './utils/db.js';

connectDB();
```

The database connection is established before the server begins accepting requests.

This ensures that all API operations requiring database access can execute successfully. If the database connection fails, the application will stop during startup instead of failing while serving client requests.

Keeping the database logic inside a dedicated utility file improves modularity and allows the connection code to be reused and maintained independently.

---

## 4.4 Configuring the Server Port

```javascript
const PORT = process.env.PORT || 5000;
```

The application first checks whether a port number has been provided through the environment variables.

If no value is available, the server defaults to **5000**.

This approach allows the same application to run correctly in both local development and production environments where hosting platforms assign their own ports.

---

## 4.5 Creating the Express Application

```javascript
const app = express();
```

This statement creates an Express application instance.

The application instance acts as the central object responsible for:

- Registering middleware
- Defining routes
- Processing requests
- Sending responses
- Managing the application's lifecycle

Every request received by the backend passes through this application instance.

---

## 4.6 Registering Middleware

```javascript
app.use(cookieParser());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));
```

Middleware consists of functions that execute between receiving an HTTP request and reaching the route handler.

### Cookie Parser

```javascript
app.use(cookieParser());
```

This middleware reads cookies sent by the client and stores them inside:

```javascript
req.cookies
```

It is commonly used for authentication when JWT tokens are stored as cookies.

---

### JSON Parser

```javascript
app.use(express.json());
```

This middleware converts incoming JSON request bodies into JavaScript objects.

Example:

Client sends

```json
{
    "email":"user@gmail.com",
    "password":"123456"
}
```

After parsing:

```javascript
req.body.email
```

Without this middleware, `req.body` would be undefined.

---

### URL Encoded Parser

```javascript
app.use(express.urlencoded({ extended: true }));
```

This middleware processes HTML form submissions using the

```
application/x-www-form-urlencoded
```

content type.

It converts form data into a JavaScript object that can be accessed using `req.body`.

---

## 4.7 Registering Routes

```javascript
app.use('/api/user', userRouter);

app.use('/api/list', listRouter);
```

Routes define how the backend responds to specific API requests.

Requests beginning with:

```
/api/user
```

are forwarded to **userRouter**.

Requests beginning with:

```
/api/list
```

are forwarded to **listRouter**.

Each router further delegates the request to the appropriate controller responsible for executing the business logic.

---

## 4.8 Production Configuration

```javascript
const __dirname = path.resolve();

if(process.env.NODE_ENV == 'production') {

    app.use(express.static(...));

    app.get(/.*/, ...)

}
```

When the application is deployed, Express serves the compiled React application as static files.

The `express.static()` middleware makes files such as HTML, CSS, JavaScript, and images available to the browser.

For any route not handled by the backend, `index.html` is returned. This enables React Router to manage client-side navigation without causing 404 errors when users refresh or directly access a page.

---

## 4.9 Development Configuration

```javascript
app.get('/', (req,res)=>{
    res.send("API is running....")
})
```

During development, visiting the root endpoint returns a simple message confirming that the backend server is running successfully.

This endpoint is primarily used for testing the server.

---

## 4.10 Error Handling

```javascript
app.use(notFound);

app.use(errorHandler);
```

Error handling middleware is registered after all routes.

The `notFound` middleware handles requests for undefined routes by returning a **404 Not Found** response.

The `errorHandler` middleware catches unexpected runtime errors and returns a structured error response instead of crashing the server.

Centralized error handling improves consistency and simplifies debugging.

---

## 4.11 Starting the Server

```javascript
app.listen(PORT, () => {
    console.log(`Server Started on ${PORT}`);
});
```

The `listen()` method starts the HTTP server and instructs it to wait for incoming client requests on the specified port.

Once the server starts successfully, it becomes accessible through:

```
http://localhost:5000
```

or the production URL assigned by the hosting platform.

---

# 5. Technical Concepts

## Express.js

Express.js is a lightweight web application framework built on top of Node.js. It simplifies backend development by providing routing, middleware support, request handling, and response management.

---

## Middleware

Middleware is a function executed during the request-response cycle before the request reaches the controller.

It is commonly used for:

- Authentication
- Logging
- Cookie parsing
- JSON parsing
- Error handling

---

## Environment Variables

Environment variables are configuration values stored outside the application's source code.

Examples include:

- Database connection string
- JWT secret
- API keys
- Port number

Using environment variables improves security and allows different configurations for multiple environments.

---

## Routing

Routing is the mechanism used to map incoming HTTP requests to the appropriate controller functions.

It organizes API endpoints and keeps the application modular.

---

## Static File Serving

Static files include assets that do not change while being served, such as HTML, CSS, JavaScript, and images.

In production, Express serves the React application's build files using `express.static()`.

---

## Error Handling Middleware

Error handling middleware centralizes exception handling throughout the application.

Instead of handling errors inside every controller, all unexpected errors are processed by a single middleware, resulting in consistent error responses.

---

# 6. Request Flow

```text
Client
   │
   ▼
Express Server
   │
   ▼
Middleware
   │
   ▼
Route
   │
   ▼
Controller
   │
   ▼
MongoDB
   │
   ▼
Response
```

1. The client sends an HTTP request.
2. Express receives the request.
3. Middleware processes cookies and request data.
4. Express identifies the matching route.
5. The corresponding controller executes the business logic.
6. The controller communicates with MongoDB.
7. The server returns a response to the client.

---

# 7. Best Practices

- Keep `server.js` focused only on application configuration.
- Store sensitive information inside environment variables.
- Register middleware before defining routes.
- Organize routes, controllers, middleware, and utilities into separate modules.
- Establish the database connection before accepting requests.
- Use centralized error handling for consistent error responses.

---

# 8. Summary

The `server.js` file serves as the foundation of the backend application. It initializes the Express server, loads configuration values, establishes the MongoDB connection, configures middleware, registers application routes, serves the frontend in production, manages errors, and starts the server. By keeping these responsibilities centralized and modular, the application remains scalable, maintainable, and easy to extend.