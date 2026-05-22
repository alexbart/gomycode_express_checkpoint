// Import express
const express = require("express");

// Import path
const path = require("path");

// Import custom middleware
const workingHours = require("./middleware/workingHours");

// Create express app
const app = express();

// Define port
const PORT = 3000;

// Serve static files (CSS)
app.use(express.static(path.join(__dirname, "public")));

// Use middleware
app.use(workingHours);

// Home Route
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "home.html"));
});

// Services Route
app.get("/services", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "services.html"));
});

// Contact Route
app.get("/contact", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "contact.html"));
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});