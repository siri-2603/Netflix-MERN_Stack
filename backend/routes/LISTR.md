# List Routes (`listRoutes.js`)

## 1. Overview

The `listRoutes.js` file defines all API endpoints related to the user's **My List** feature. It maps incoming requests to the appropriate controller functions and ensures that only authenticated users can access these routes.

---

## 2. Purpose

- Define routes for managing the user's watchlist.
- Protect all list-related APIs using authentication middleware.
- Forward requests to the appropriate controller.

---

## 3. Technologies Used

| Technology | Purpose |
|------------|---------|
| **Express.js** | Creates and manages API routes. |
| **Authentication Middleware** | Verifies that the user is logged in before accessing the routes. |
| **List Controller** | Contains the business logic for watchlist operations. |

---

## 4. Available Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| **GET** | `/api/list` | Retrieves the authenticated user's watchlist. |
| **POST** | `/api/list/add` | Adds a movie or TV show to the watchlist. |
| **POST** | `/api/list/remove` | Removes a movie or TV show from the watchlist. |

---

## 5. Route Protection

All routes in this file are protected using the authentication middleware.

Before any request reaches the controller, the middleware verifies the user's JWT. If the user is authenticated, the request proceeds to the controller; otherwise, an unauthorized response is returned.

---

## 6. Request Flow

```text
Client Request
      │
      ▼
List Route
      │
      ▼
Authentication Middleware
      │
      ▼
List Controller
      │
      ▼
MongoDB
      │
      ▼
Response
```

---

## 7. Best Practices

- Keep route files focused only on endpoint definitions.
- Move business logic to controllers.
- Protect sensitive routes using authentication middleware.
- Use meaningful endpoint names for better readability.

---

## 8. Summary

The `listRoutes.js` file defines the API endpoints for managing the user's watchlist. It secures all routes using authentication middleware and forwards requests to the appropriate controller, keeping the routing layer clean and organized.