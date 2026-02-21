const express = require("express");
const app = express();

app.use(express.json());

let users = [
  { id: 1, name: "Salli", age: 18 },
  { id: 2, name: "Jacob", age: 22 },
  { id: 3, name: "Sultan", age: 16 },
  { id: 3, name: "Maria", age: 32 }
];

function validateUser(name, age) {
  if (!name || !String(name).trim()) return "Name required";
  const a = Number(age);
  if (!Number.isFinite(a)) return "Age must be number";
  if (a <= 0) return "Age must be > 0";
  return null;
}

app.get("/users", (req, res) => {
  let result = [...users];

  const minAge = req.query.minAge !== undefined ? Number(req.query.minAge) : null;
  const maxAge = req.query.maxAge !== undefined ? Number(req.query.maxAge) : null;

  if (minAge !== null && !Number.isFinite(minAge))
    return res.status(400).json({ message: "minAge must be number" });
  if (maxAge !== null && !Number.isFinite(maxAge))
    return res.status(400).json({ message: "maxAge must be number" });

  if (minAge !== null) result = result.filter((u) => u.age >= minAge);
  if (maxAge !== null) result = result.filter((u) => u.age <= maxAge);

  res.json(result);
});

app.get("/users/:id", (req, res) => {
  const id = Number(req.params.id);
  const user = users.find((u) => u.id === id);
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
});

app.post("/users", (req, res) => {
  const { name, age } = req.body;

  const err = validateUser(name, age);
  if (err) return res.status(400).json({ message: err });

  const newId = users.length ? Math.max(...users.map((u) => u.id)) + 1 : 1;
  const newUser = { id: newId, name: String(name).trim(), age: Number(age) };
  users.push(newUser);

  res.status(201).json(newUser);
});

app.put("/users/:id", (req, res) => {
  const id = Number(req.params.id);
  const idx = users.findIndex((u) => u.id === id);
  if (idx === -1) return res.status(404).json({ message: "User not found" });

  const { name, age } = req.body;
  const err = validateUser(name, age);
  if (err) return res.status(400).json({ message: err });

  users[idx] = { id, name: String(name).trim(), age: Number(age) };
  res.json(users[idx]);
});

app.delete("/users/:id", (req, res) => {
  const id = Number(req.params.id);
  const idx = users.findIndex((u) => u.id === id);
  if (idx === -1) return res.status(404).json({ message: "User not found" });

  const deleted = users.splice(idx, 1)[0];
  res.json(deleted);
});

app.listen(3000, () => console.log("http://localhost:3000"));