# List Controller (`listController.js`)

## 1. Overview

The `listController.js` file manages the user's **My List** feature. It contains the business logic for retrieving, adding, and removing movies or TV shows from a user's personal watchlist.

All the APIs in this controller are protected, which means only authenticated users can access them.

---

## 2. Purpose

- Retrieve the user's saved movie list.
- Add a movie or TV show to the user's watchlist.
- Remove a movie or TV show from the watchlist.
- Prevent duplicate movies from being added.

---

## 3. Technologies Used

| Technology | Purpose |
|------------|---------|
| **Express.js** | Handles API requests and responses. |
| **Mongoose** | Performs database operations on the User collection. |
| **Express Async Handler** | Simplifies asynchronous error handling. |

---

# 4. API Functions

### Get My List

Retrieves all movies and TV shows saved by the authenticated user.

**Response**

- Returns the user's watchlist.
- Sends a success message along with the data.

---

### Add to My List

Adds a movie or TV show to the authenticated user's watchlist.

Before adding the movie:

- Required movie details are validated.
- The movie is added only if it does not already exist in the list.

If the user is not found, an error response is returned.

---

### Remove from My List

Removes a movie or TV show from the authenticated user's watchlist.

The movie is identified using its **movieId**.

After successful removal, the updated watchlist is returned.

---

## 5. Technical Concepts

### Controller

A controller contains the application's business logic. It receives requests from routes, performs the required operations, interacts with the database, and returns a response.

---

### Authentication

The controller accesses the logged-in user's information through `req.user`, which is provided by the authentication middleware.

This ensures users can only manage their own watchlist.

---

### `$addToSet`

`$addToSet` is a MongoDB update operator that adds an item to an array only if it does not already exist.

This prevents duplicate movies from being saved in the user's watchlist.

---

### `$pull`

`$pull` is a MongoDB update operator used to remove an item from an array based on a matching condition.

In this project, it removes a movie from **My List** using its `movieId`.

---

## 6. Request Flow

```text
Client Request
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

- Validate user input before performing database operations.
- Allow only authenticated users to manage their watchlist.
- Prevent duplicate entries using `$addToSet`.
- Return the updated watchlist after every modification.
- Keep database operations inside the controller.

---

## 8. Summary

The `listController.js` file manages all operations related to the user's watchlist. It allows authenticated users to view, add, and remove movies or TV shows while ensuring data consistency and preventing duplicate entries.