import express from "express";
import employees from "./db/employees.js";

const app = express();

app.get("/", (req, res) => {
  res.send("Hello employees!");
});

app.get("/employees/random", (req, res) => {
  if (!employees.length) return res.status(404).send("No employees available");
  const rand = employees[Math.floor(Math.random() * employees.length)];
  res.json(rand);
});

app.get("/employees", (req, res) => {
  res.json(employees);
});

app.get("/employees/:id", (req, res) => {
  const id = Number(req.params.id);
  const employee = employees.find((e) => e.id === id);
  if (!employee) return res.status(404).send("Employee not found");
  res.json(employee);
});

export default app;
