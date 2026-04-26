const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

let users = [];
let contributions = [];
let expenses = [];

app.get("/", (req, res) => {
  res.send("SatsangPay Backend Running 🚀");
});

app.post("/register", (req, res) => {
  users.push(req.body);
  res.json({ message: "User Registered", users });
});

app.get("/users", (req, res) => {
  res.json(users);
});

app.post("/contribution", (req, res) => {
  contributions.push(req.body);
  res.json({ message: "Contribution Added" });
});

app.post("/expense", (req, res) => {
  expenses.push(req.body);
  res.json({ message: "Expense Added" });
});

app.get("/dashboard", (req, res) => {
  const totalContributions = contributions.reduce((a, b) => a + Number(b.amount), 0);
  const totalExpenses = expenses.reduce((a, b) => a + Number(b.amount), 0);

  res.json({
    users,
    contributions,
    expenses,
    balance: totalContributions - totalExpenses,
  });
});

app.listen(5000, () => {
  console.log("Server started on port 5000");
});