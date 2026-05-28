import express from 'express';

const app = express();
const PORT = process.env.PORT || 3000;

// ==========================================
// 1. MOCK DATA & STATE
// ==========================================
// In-memory array acting as our temporary database
let users = [
  { id: 1, name: "Alice Johnson", email: "alice@example.com" },
  { id: 2, name: "Bob Smith", email: "bob@example.com" },
  { id: 3, name: "Charlie Brown", email: "charlie@example.com" }
];

// Counter to generate unique sequential IDs for new users
let nextId = 4;

// ==========================================
// 2. MIDDLEWARE CONFIGURATION
// ==========================================

// Built-in Express middleware to parse incoming requests with JSON payloads
app.use(express.json());

// Custom logging middleware: logs HTTP method, URL, and timestamp for every request
app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.url}`);
  next(); // Pass control to the next middleware or route handler
});

// ==========================================
// 3. REST API ENDPOINTS
// ==========================================

/**
 * @route   GET /users
 * @desc    Retrieve a list of all users
 * @access  Public
 */
app.get('/users', (req, res) => {
  // Returns status 200 (OK) with the list of users in JSON format
  res.status(200).json(users);
});

/**
 * @route   GET /users/:id
 * @desc    Retrieve a single user by their ID
 * @access  Public
 */
app.get('/users/:id', (req, res) => {
  // Extract and parse the route parameter ID to an integer
  const userId = parseInt(req.params.id, 10);

  // Validate if the provided ID is a valid number
  if (isNaN(userId)) {
    return res.status(400).json({
      error: "Bad Request",
      message: "User ID must be a valid integer."
    });
  }

  // Search for the user in the mock database
  const user = users.find(u => u.id === userId);

  // If user does not exist, return 404 (Not Found)
  if (!user) {
    return res.status(404).json({
      error: "Not Found",
      message: `User with ID ${userId} not found.`
    });
  }

  // Return status 200 (OK) with the matching user object
  res.status(200).json(user);
});

/**
 * @route   POST /users
 * @desc    Create a new user
 * @access  Public
 */
app.post('/users', (req, res) => {
  const { name, email } = req.body;
  const validationErrors = [];

  // Syntactic & Semantic Validation: Check name
  if (name === undefined || name === null) {
    validationErrors.push("Field 'name' is required.");
  } else if (typeof name !== 'string' || name.trim() === '') {
    validationErrors.push("Field 'name' must be a non-empty string.");
  }

  // Syntactic & Semantic Validation: Check email
  if (email === undefined || email === null) {
    validationErrors.push("Field 'email' is required.");
  } else if (typeof email !== 'string') {
    validationErrors.push("Field 'email' must be a string.");
  } else {
    // Basic RFC 5322 compliant regex for email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      validationErrors.push("Field 'email' must follow a valid email address format (e.g., user@example.com).");
    }
  }

  // If there are validation failures, return 400 (Bad Request) with details
  if (validationErrors.length > 0) {
    return res.status(400).json({
      error: "Validation Failed",
      details: validationErrors
    });
  }

  // Create new user object
  const newUser = {
    id: nextId++,
    name: name.trim(),
    email: email.trim().toLowerCase()
  };

  // Add the new user to our in-memory data store
  users.push(newUser);

  // Return status 201 (Created) with the newly created user resource
  res.status(201).json(newUser);
});

/**
 * @route   DELETE /users/:id
 * @desc    Delete a user by their ID (Bonus Endpoint)
 * @access  Public
 */
app.delete('/users/:id', (req, res) => {
  // Extract and parse the route parameter ID to an integer
  const userId = parseInt(req.params.id, 10);

  // Validate if the provided ID is a valid number
  if (isNaN(userId)) {
    return res.status(400).json({
      error: "Bad Request",
      message: "User ID must be a valid integer."
    });
  }

  // Find the index of the user with the matching ID
  const userIndex = users.findIndex(u => u.id === userId);

  // If user is not found, return 404 (Not Found)
  if (userIndex === -1) {
    return res.status(404).json({
      error: "Not Found",
      message: `User with ID ${userId} not found.`
    });
  }

  // Remove the user from the array and capture the deleted object
  const [deletedUser] = users.splice(userIndex, 1);

  // Return status 200 (OK) with confirmation and the details of the deleted user
  res.status(200).json({
    message: "User successfully deleted.",
    user: deletedUser
  });
});

// ==========================================
// 4. ERROR & FALLBACK HANDLERS
// ==========================================

// Middleware to handle undefined/unhandled routes (Catch-all 404)
app.use((req, res, next) => {
  res.status(404).json({
    error: "Not Found",
    message: `Cannot ${req.method} ${req.url}. Route not defined.`
  });
});

// Global Error Handling Middleware to catch any unhandled server errors (Catch-all 500)
// Must have 4 parameters (err, req, res, next) so Express identifies it as an error handler
app.use((err, req, res, next) => {
  console.error("Unhandled Server Error:", err);
  
  // Respond with a structured JSON error response
  res.status(500).json({
    error: "Internal Server Error",
    message: err.message || "An unexpected error occurred on the server."
  });
});

// ==========================================
// 5. SERVER INITIALIZATION
// ==========================================
app.listen(PORT, () => {
  console.log(`Server is running locally at http://localhost:${PORT}`);
  console.log(`Press Ctrl+C to terminate the server`);
});
