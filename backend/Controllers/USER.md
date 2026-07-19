# User Controller (`userController.js`)

## 1. Overview

The `userController.js` file contains the business logic for user authentication and profile management. It handles user registration, login, logout, retrieving profile details, and updating user information.

Each function receives a request from the corresponding route, performs the required database operations, and returns an appropriate response.

---

## 2. Purpose

- Register a new user.
- Authenticate existing users.
- Generate authentication tokens.
- Logout authenticated users.
- Retrieve user profile information.
- Update user profile details.

---

## 3. Technologies Used

| Technology | Purpose |
|------------|---------|
| **Express.js** | Handles API requests and responses. |
| **Mongoose** | Performs database operations. |
| **Express Async Handler** | Handles asynchronous errors. |
| **JWT** | Authenticates users using secure tokens. |

---

# 4. API Functions

### User Registration

Creates a new user account after validating the input details.

Before creating the account:

- Ensures all required fields are provided.
- Checks whether the email is already registered.
- Encrypts the password before storing it in the database.
- Generates a JWT after successful registration.

---

### User Login

Authenticates an existing user.

The login process includes:

- Validating the email and password.
- Verifying the password against the encrypted password stored in the database.
- Generating a JWT after successful authentication.
- Returning the user's basic information.

---

### User Logout

Logs out the authenticated user by clearing the JWT stored in the browser cookie.

After logout, the user must log in again to access protected resources.

---

### Get User Profile

Retrieves the profile information of the authenticated user.

Only logged-in users can access this endpoint because it uses the authentication middleware.

---

### Update User Profile

Allows an authenticated user to update their profile information.

Users can update:

- Name
- Email
- Password

Before updating the email, the application checks whether it is already being used by another user.

If the password is updated, it is automatically encrypted before being saved.

---

## 5. Technical Concepts

### Authentication

Authentication verifies the identity of a user before allowing access to protected resources. In this project, authentication is implemented using JWT stored in HTTP-only cookies.

---

### Controller

A controller contains the business logic of the application. It processes incoming requests, interacts with the database, and sends responses back to the client.

---

### JWT (JSON Web Token)

JWT is used to identify authenticated users. After a successful login or registration, a signed token is generated and stored in the browser cookie. This token is verified whenever the user accesses protected routes.

---

### Password Hashing

Passwords are never stored as plain text. Before saving a password, it is encrypted using **bcrypt**, making user credentials more secure.

---

### Protected Routes

Protected routes can only be accessed by authenticated users. The authentication middleware verifies the JWT before allowing the request to reach the controller.

---

## 6. Request Flow

```text
Client Request
      │
      ▼
User Route
      │
      ▼
Authentication Middleware (Protected APIs)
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

- Validate all user inputs before processing.
- Store passwords in encrypted form.
- Use JWT for authentication.
- Prevent duplicate email registrations.
- Keep authentication logic separate from routing.
- Return only the required user information in API responses.

---

## 8. Summary

The `userController.js` file manages all user-related operations, including registration, login, logout, profile retrieval, and profile updates. It ensures secure authentication using JWT, protects user credentials through password hashing, and provides a centralized location for handling user business logic.