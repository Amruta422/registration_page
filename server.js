
const express = require("express");
const fs = require("fs");
const bcrypt = require("bcryptjs");

const app = express();

app.use(express.json());
app.use(express.static("public"));

function getUsers() {
    return JSON.parse(fs.readFileSync("users.json"));
}

// Register
app.post("/register", async (req, res) => {
    let users = getUsers();

    let { userId, name, password } = req.body;

    if (users.find(u => u.userId === userId)) {
        return res.json({ message: "User already exists" });
    }

    let newUser = {
        userId,
        name,
        password: await bcrypt.hash(password, 10)
    };

    users.push(newUser);
    fs.writeFileSync("users.json", JSON.stringify(users, null, 2));

    res.json({ message: "Registration successful" });
});

// Login
app.post("/login", async (req, res) => {
    let users = getUsers();

    let { userId, password } = req.body;

    let user = users.find(u => u.userId === userId);

    if (user && await bcrypt.compare(password, user.password)) {
        res.json({ message: "Login successful", name: user.name });
    } else {
        res.json({ message: "Invalid User ID or Password" });
    }
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
