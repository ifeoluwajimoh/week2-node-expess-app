require("dotenv").config();

const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.use(express.json());


/** STATIC FILES (HTML at /)*/
app.use(express.static("public"));

/**GET /*/
app.get("/", (req, res) => {
  res.json({ message: "my week 2 api" });
});

/** POST /user*/
app.post("/user", (req, res) => {
  const { name, email } = req.body || {};

  if (!name || !email) {
    return res.status(400).json({
      success: false,
      message: "Name and email are required"
    });
  }

  res.json({
    message: "Hello, Ifeoluwa",
    user: { name, email },
  });
});
/*** GET /user/:id */
app.get("/user/:id", (req, res) => {
  const { id } = req.params;

  return res.json({
    message: "User profile",
    userId: id,
  });
});

/**
 * 404 HANDLER
 */
app.use((req, res) => {
  res.status(404).json({
    error: "Route not found",
  });
});

/**
 * START SERVER
 */
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});