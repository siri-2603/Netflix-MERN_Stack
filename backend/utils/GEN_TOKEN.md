# JWT Token Generation (`generateToken.js`)

## 1. Overview

The `generateToken.js` file is responsible for generating a **JSON Web Token (JWT)** after a user successfully logs in or registers. The generated token is stored in a secure cookie, allowing the user to stay authenticated while accessing protected resources.

---

## 2. Purpose

- Generate a JWT for authenticated users.
- Store the token in a browser cookie.
- Configure cookie security options.
- Reuse the same token generation logic across the application.

---

## 3. Technology Used

| Technology | Purpose |
|-----------|---------|
| jsonwebtoken | Generates JWT tokens for authentication. |
| Cookies | Stores the generated token in the browser. |

---

## 4. Code Explanation

### Importing JWT

```javascript
import jwt from "jsonwebtoken";
```

Imports the **jsonwebtoken** package, which is used to create authentication tokens.

---

### Creating the Token

```javascript
const token = jwt.sign(
    { userId },
    process.env.JWT_SECRET,
    { expiresIn: "30d" }
);
```

Creates a JWT containing the user's ID.

- **Payload** → Stores the user's ID.
- **JWT_SECRET** → Signs the token securely.
- **expiresIn** → Token remains valid for 30 days.

---

### Setting the Cookie

```javascript
res.cookie("jwt", token, {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV !== "development",
    maxAge: 30 * 24 * 60 * 60 * 1000,
});
```

Stores the generated token in a browser cookie.

| Option | Description |
|---------|-------------|
| `httpOnly` | Prevents JavaScript from accessing the cookie. |
| `sameSite` | Helps protect against CSRF attacks. |
| `secure` | Sends the cookie only over HTTPS in production. |
| `maxAge` | Cookie expires after 30 days. |

---

### Exporting the Function

```javascript
export default generateToken;
```

Exports the function so it can be used inside authentication controllers.

---

## 5. Technical Concepts

### JSON Web Token (JWT)

JWT is a secure token used to identify authenticated users. Instead of storing user session data on the server, the application stores a signed token in the user's browser.

### Payload

The payload is the information stored inside the JWT. In this project, it contains only the user's ID.

### HTTP-only Cookie

An HTTP-only cookie cannot be accessed using JavaScript, making it more secure against XSS attacks.

---

## 6. Flow

```text
User Login
     │
     ▼
Generate JWT
     │
     ▼
Store Token in Cookie
     │
     ▼
Send Response
     │
     ▼
Browser Saves Cookie
```

---

## 7. Best Practices

- Store the JWT secret in the `.env` file.
- Use HTTP-only cookies for authentication.
- Set an expiration time for the token.
- Keep token generation logic in a separate utility file.

---

## 8. Summary

The `generateToken.js` file creates a JWT after successful authentication and stores it in a secure cookie. This allows authenticated users to access protected routes without logging in for every request.