# User Routes (`userRoutes.js`)

## 1. Overview

The `userRoutes.js` file defines all API endpoints related to user authentication and profile management. It connects incoming HTTP requests to the appropriate controller functions and protects sensitive routes using authentication middleware.

---

## 2. Purpose

- Register new users.
- Authenticate existing users.
- Log out users.
- Retrieve user profile information.
- Update user profile details.
- Protect private routes from unauthorized access.

---

## 3. Technologies Used

| Technology | Purpose |
|------------|---------|
| **Express.js** | Creates and manages API routes. |
| **Authentication Middleware** | Verifies the user's identity before allowing access to protected routes. |
| **User Controller** | Contains the business logic for user-related operations. |

---

## 4. Available Routes

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| **POST** | `/api/user` | Register a new user. | Public |
| **POST** | `/api/user/auth` | Login an existing user. | Public |
| **POST** | `/api/user/logout` | Logout the current user. | Public |
| **GET** | `/api/user/profile` | Retrieve the logged-in user's profile. | Protected |
| **PUT** | `/api/user/profile` | Update the logged-in user's profile. | Protected |

---

## 5. Route Protection

The **Profile** routes are protected using the authentication middleware.

Before the request reaches the controller, the middleware verifies the user's JWT stored in the browser cookie. If the user is authenticated, the request proceeds; otherwise, an **Unauthorized (401)** response is returned.

The **Register**, **Login**, and **Logout** routes are public because users must be able to access them without prior authentication.

---

## 6. Request Flow

```text
Client Request
      │
      ▼
User Route
      │
      ├──────────────► Public Route
      │                     │
      │                     ▼
      │              User Controller
      │
      └──────────────► Protected Route
                            │
                            ▼
                Authentication Middleware
                            │
                            ▼
                     User Controller
                            │
                            ▼
                         MongoDB
                            │
                            ▼
                         Response
```

---

## 7. Best Practices

- Keep routing logic separate from business logic.
- Protect sensitive endpoints using authentication middleware.
- Use appropriate HTTP methods for each operation.
- Organize related routes in a dedicated router file.
- Keep endpoint names simple and meaningful.

---

## 8. Summary

The `userRoutes.js` file defines all user-related API endpoints for the application. It connects client requests to the appropriate controller functions, protects private routes using authentication middleware, and provides a clean and organized routing structure for user authentication and profile management.