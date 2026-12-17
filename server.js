
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Serve frontend
app.use(express.static(path.join(__dirname, "public")));

// Employee data
const employees = [
    {
        id: 1,
        name: "Rahul Kumar",
        role: "Software Engineer",
        department: "IT"
    },
    {
        id: 2,
        name: "Priya Sharma",
        role: "HR Executive",
        department: "HR"
    },
    {
        id: 3,
        name: "Arjun Reddy",
        role: "Cloud Engineer",
        department: "Cloud"
    }
];

// Health API
app.get("/api/health", (req, res) => {
    res.json({
        status: "OK",
        message: "Employee Management API is running"
    });
});

// Employee API
app.get("/api/employees", (req, res) => {
    res.json(employees);
});

// Start server only when running directly
if (require.main === module) {
    app.listen(PORT, "0.0.0.0", () => {
        console.log(`Server running at http://localhost:${PORT}`);
    });
}

// Export for automated tests
module.exports = app;
