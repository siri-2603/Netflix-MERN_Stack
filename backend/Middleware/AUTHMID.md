# Authentication Middleware (`authMiddleware.js`)

## 1. Overview

The `authMiddleware.js` file protects private routes by verifying whether the user is authenticated. It checks for a valid JWT stored in the browser cookies and allows only authenticated users to access protected resources.

---

## 2. Purpose

- Read the JWT from the request cookies.
- Verify whether the token is valid.
- Retrieve the authenticated user's details from the database.
- Attach the user information to the request object.
- Prevent unauthorized users from accessing protected routes.

---

## 3. Technologies Used

| Technology | Purpose |
|-----------|---------|
| **JWT (jsonwebtoken)** | Verifies the authentication token. |
| **Cookie Parser** | Reads the JWT stored in browser cookies. |
| **Express Async Handler** | Handles asynchronous errors without using multiple `try...catch` blocks. |
| **Mongoose** | Retrieves user information from MongoDB. |

---

# 4. Code Explanation

### Importing Required Modules

```javascript
import asyncHandler from "express-async-handler";
import jwt from "jsonwebtoken";
import User from "../Models/userModel.js";
```

These modules are used to verify the JWT, handle asynchronous operations, and retrieve user information from the database.

---

### Creating the Authentication Middleware

```javascript
const protect = asyncHandler(async (req, res, next) => {
```

Creates middleware that runs before protected routes.

---

### Reading the JWT

```javascript
const token = req.cookies.jwt;
```

Retrieves the JWT stored in the browser cookie.

---

### Verifying the Token

```javascript
const decode = jwt.verify(token, process.env.JWT_SECRET);
```

Verifies whether the token is valid using the secret key.

If the token is invalid or expired, an error is thrown.

---

### Finding the User

```javascript
const exists = await User.findById(decode.userId).select("-password");
```

Retrieves the authenticated user's details from MongoDB using the user ID stored in the JWT.

The password field is excluded before sending the user data.

---

### Attaching User Information

```javascript
req.user = exists;
next();
```

Stores the authenticated user's information inside `req.user` so it can be accessed by the next middleware or controller.

`next()` passes control to the next function in the request cycle.

---

### Handling Errors

If:

- no token is found,
- the token is invalid,
- or the user no longer exists,

the middleware returns an appropriate error and prevents access to the protected route.

---

## 5. Technical Concepts

### Authentication

Authentication is the process of verifying a user's identity before allowing access to protected resources.

---

### Middleware

Middleware is a function that executes before the request reaches the controller. It can modify the request, validate data, or stop the request if necessary.

---

### JWT Verification

`jwt.verify()` checks whether the token was signed using the correct secret key and whether it has expired.

---

### Request Object (`req.user`)

After successful authentication, the user's details are attached to the request object using `req.user`. Controllers can then access the authenticated user's information without querying the token again.

---

## 6. Flow

```text
Client Request
      │
      ▼
Read JWT from Cookie
      │
      ▼
Verify JWT
      │
      ▼
Find User in MongoDB
      │
      ▼
Attach User to req.user
      │
      ▼
Call next()
      │
      ▼
Controller Executes
```

---

## 7. Best Practices

- Store JWTs in HTTP-only cookies.
- Verify every token before accessing protected routes.
- Exclude sensitive fields such as passwords.
- Keep authentication logic inside middleware for reusability.

---

## 8. Summary

The `authMiddleware.js` file ensures that only authenticated users can access protected routes. It verifies the JWT, retrieves the user's information from MongoDB, attaches it to the request object, and forwards the request to the appropriate controller.