# Node.js & Express REST API Demo

A simple, robust backend REST API built with Node.js and Express to demonstrate core backend development concepts. This project implements a mock database for managing a list of users, showcasing routing, HTTP status codes, request body validation, logging middleware, and global error handling.

---

## 📁 Project Structure

```text
Internship week 2 Task/
├── node_modules/          # Installed dependencies (Express, etc.)
├── package.json           # Project metadata, scripts, and dependencies
├── package-lock.json      # Dependency tree lockfile
├── server.js              # Entry point containing the Express server and API logic
└── README.md              # Project documentation and API guide (this file)
```

---

## 🚀 How to Run Locally

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (v18+ recommended. This project was developed and tested using Node v24.13.0).

### Installation Steps

1. **Clone or Navigate to the Directory**:
   Ensure you are in the project folder:
   ```bash
   cd "c:\Users\Labib\Desktop\Internship week 2 Task"
   ```

2. **Install Dependencies**:
   Install Express and other project dependencies listed in `package.json`:
   ```bash
   npm install
   ```

### Starting the Server

There are two npm scripts defined for running the project:

- **Start in production/standard mode**:
  ```bash
  npm start
  ```
- **Start in development mode (hot reloading)**:
  This script uses Node's native `--watch` flag to automatically restart the server whenever files change:
  ```bash
  npm run dev
  ```

Upon success, you should see the following console output:
```text
Server is running locally at http://localhost:3000
Press Ctrl+C to terminate the server
```

---

## 📡 API Endpoints Documentation

The base URL for all endpoints is: `http://localhost:3000`

### 1. Retrieve All Users
* **Method:** `GET`
* **Path:** `/users`
* **Description:** Retrieves the list of all active users in the in-memory store.
* **Response:**
  * **Status:** `200 OK`
  * **Body (JSON):**
    ```json
    [
      {
        "id": 1,
        "name": "Alice Johnson",
        "email": "alice@example.com"
      },
      {
        "id": 2,
        "name": "Bob Smith",
        "email": "bob@example.com"
      },
      {
        "id": 3,
        "name": "Charlie Brown",
        "email": "charlie@example.com"
      }
    ]
    ```

### 2. Retrieve User by ID
* **Method:** `GET`
* **Path:** `/users/:id`
* **Description:** Retrieves a single user matching the numeric ID provided in the URL parameter.
* **Success Response:**
  * **Status:** `200 OK`
  * **Body (JSON):**
    ```json
    {
      "id": 2,
      "name": "Bob Smith",
      "email": "bob@example.com"
    }
    ```
* **Failure Responses:**
  * **Status:** `400 Bad Request` (Invalid ID format)
    ```json
    {
      "error": "Bad Request",
      "message": "User ID must be a valid integer."
    }
    ```
  * **Status:** `404 Not Found` (ID does not exist)
    ```json
    {
      "error": "Not Found",
      "message": "User with ID 999 not found."
    }
    ```

### 3. Create a New User
* **Method:** `POST`
* **Path:** `/users`
* **Description:** Creates a new user. The server performs both presence and format validation on the input.
* **Headers:** `Content-Type: application/json`
* **Request Body (JSON):**
  ```json
  {
    "name": "David Miller",
    "email": "david.miller@example.com"
  }
  ```
* **Success Response:**
  * **Status:** `201 Created`
  * **Body (JSON):**
    ```json
    {
      "id": 4,
      "name": "David Miller",
      "email": "david.miller@example.com"
    }
    ```
* **Validation Failure Response:**
  * **Status:** `400 Bad Request`
  * **Body (JSON):**
    ```json
    {
      "error": "Validation Failed",
      "details": [
        "Field 'name' must be a non-empty string.",
        "Field 'email' must follow a valid email address format (e.g., user@example.com)."
      ]
    }
    ```

### 4. Delete a User (Bonus)
* **Method:** `DELETE`
* **Path:** `/users/:id`
* **Description:** Deletes the user matching the provided ID from the database.
* **Success Response:**
  * **Status:** `200 OK`
  * **Body (JSON):**
    ```json
    {
      "message": "User successfully deleted.",
      "user": {
        "id": 1,
        "name": "Alice Johnson",
        "email": "alice@example.com"
      }
    }
    ```
* **Failure Response:**
  * **Status:** `404 Not Found` (ID does not exist)
    ```json
    {
      "error": "Not Found",
      "message": "User with ID 1 not found."
    }
    ```

---

## 🛠️ Core Concepts Demonstrated

### 1. RESTful Route Naming
We follow REST guidelines by using resource nouns (`/users`) instead of action verbs (`/getUsers`, `/createUser`). The action is instead defined by the HTTP method:
- `GET /users` to list.
- `POST /users` to create.
- `DELETE /users/:id` to remove.

### 2. HTTP Status Codes
Proper semantic usage of status codes:
- **`200 OK`**: Successful request returning data or confirmation.
- **`201 Created`**: Resource successfully created.
- **`400 Bad Request`**: Client-side input error (e.g. missing fields, invalid email format, non-integer ID).
- **`404 Not Found`**: Requesting a route or specific resource ID that doesn't exist.
- **`500 Internal Server Error`**: Catastrophic errors intercepted on the server.

### 3. Middleware Architecture
* **JSON Parser**: `express.json()` automatically intercepts incoming payloads, parses them, and populates `req.body` as a JavaScript object.
* **Logger**: Custom request logger logs the request time, method, and URI to the server terminal, which is essential for tracking and auditing API usage.
* **Fallback (404)**: Executed when no routing matches the path, returning a consistent JSON body.
* **Global Error Handler (500)**: Catch-all middleware intercepts runtime exceptions. This keeps the application from crashing and prevents internal system traces from leaking to clients.

### 4. Input Validation
* **Syntactic Checks**: Ensuring fields are present, have the correct data type, and are not empty.
* **Semantic Checks**: Verifying the input follows specific formatting rules, such as matching standard email patterns using regular expressions.
