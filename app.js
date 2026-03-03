const express = require("express");
const app = express();

app.use(express.json());

// ===== Mock Data =====
const users = [
    { id: 1, name: "John" },
    { id: 2, name: "Jane" },
];

const orders = [
    { id: 1, userId: 1, product: "Book" },
    { id: 2, userId: 1, product: "Pen" },
    { id: 3, userId: 2, product: "Laptop" }
];

// ===== Routes =====

// Test route
app.get("/", (req, res) => {
    res.send("Server is running 🚀");
});

// Get all users
app.get("/users", (req, res) => {
    res.json(users);
});

// Get orders by user id
app.get("/users/:id/orders", (req, res) => {
    const userId = parseInt(req.params.id);

    // เช็คก่อนว่า user มีไหม
    const user = users.find(u => u.id === userId);

    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    // หา orders ของ user
    const userOrders = orders.filter(order => order.userId === userId);

    res.json({
        user: user.name,
        totalOrders: userOrders.length,
        orders: userOrders
    });
});

// ===== Start server =====
app.listen(3000, () => {
    console.log("App listening on http://localhost:3000");
});