# User Model (`userModel.js`)

## 1. Overview

The `userModel.js` file defines the structure of the user data stored in the MongoDB database. It uses a Mongoose schema to specify the fields, validations, and methods associated with a user.

In addition to storing user information, this model also handles password encryption and password verification during authentication.

---

## 2. Purpose

- Define the structure of user documents.
- Store user account information.
- Encrypt passwords before saving them to the database.
- Verify passwords during login.
- Store the user's saved movie list.

---

## 3. Technologies Used

| Technology | Purpose |
|------------|---------|
| **MongoDB** | Stores user information. |
| **Mongoose** | Defines the schema and interacts with MongoDB. |
| **bcryptjs** | Encrypts passwords and verifies user credentials. |

---

## 4. Model Structure

### User Information

Each user document contains the following details:

| Field | Description |
|--------|-------------|
| **name** | Stores the user's name. |
| **email** | Stores the user's email address. It must be unique for every user. |
| **password** | Stores the encrypted password. Plain-text passwords are never stored. |
| **myList** | Stores the movies saved by the user. |
| **timestamps** | Automatically records when the document is created and last updated. |

---

### My List

The **myList** field stores the movies that a user saves for later viewing.

Each movie contains:

- Movie ID
- Movie Title
- Movie Poster/Image
- Movie Overview

This allows every user to maintain a personalized watchlist.

---

### Password Encryption

Before a new user is saved, the password is automatically encrypted using **bcrypt**.

Instead of storing the original password, the encrypted version (hash) is stored in the database. This improves security by ensuring that passwords cannot be read even if the database is compromised.

---

### Password Verification

During login, the password entered by the user is compared with the encrypted password stored in the database.

If both match, the user is successfully authenticated.

---

## 5. Technical Concepts

### Schema

A schema defines the structure and rules for storing data in MongoDB. It specifies the fields, their data types, and validation rules.

---

### Model

A model is created from a schema and represents a collection in MongoDB. It is used to create, read, update, and delete documents.

---

### Password Hashing

Hashing converts a password into an encrypted string that cannot be reversed.

This ensures that user passwords remain secure even if the database is exposed.

---

### Salt

A salt is a random value added to a password before hashing. It makes each password hash unique and provides additional protection against common password attacks.

---

### Password Comparison

Instead of comparing plain-text passwords, bcrypt compares the entered password with the stored hashed password to verify the user's identity.

---

## 6. Data Flow

```text
User Registration
        │
        ▼
User Information Received
        │
        ▼
Password Hashed
        │
        ▼
User Saved to MongoDB
```

During login:

```text
User Login
      │
      ▼
Entered Password
      │
      ▼
Compare with Hashed Password
      │
      ▼
Authentication Result
```

---

## 7. Best Practices

- Never store plain-text passwords.
- Always encrypt passwords before saving them.
- Keep user-related operations inside the model.
- Use unique email addresses to prevent duplicate accounts.
- Store only the required movie information in the user's watchlist.

---

## 8. Summary

The `userModel.js` file defines how user information is stored in MongoDB. It manages user details, securely encrypts passwords, verifies login credentials, and maintains each user's personalized movie watchlist. By centralizing these responsibilities within the model, the application remains secure, organized, and easy to maintain.