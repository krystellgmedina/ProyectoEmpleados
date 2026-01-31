const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");
const path = require("path");

const app = express();

const session = require("express-session");

app.use(session({
  secret: "krystell-secret",
  resave: false,
  saveUninitialized: false,
  cookie: { sameSite: "lax" }
}));


/* ========= MIDDLEWARE ========= */
app.use(cors());
app.use(express.json());

/* ========= POSTGRES ========= */
const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "pruebaskrystell",
  password: "superpass",
  port: 5433
});

pool.connect()
  .then(() => console.log("✅ Conectado a PostgreSQL"))
  .catch(err => console.error("❌ Error PostgreSQL:", err));

/* ========= SERVIR FRONTEND ========= */
app.use(express.static(path.join(__dirname, "../frontend")));

/* ========= RUTAS ========= */

// 👉 LOGIN (simple)
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (email === "admin@admin.com" && password === "superpass") {
    return res.json({ ok: true });
  }

  res.status(401).json({ error: "Credenciales incorrectas" });
});

// GET
app.get("/empleados", async (req, res) => {
  const result = await pool.query(
    "SELECT * FROM empleadoscorp ORDER BY id"
  );
  res.json(result.rows);
});

// POST
app.post("/empleados", async (req, res) => {
  const { nombre, edad, salario, correo, activo } = req.body;

  const result = await pool.query(
    `INSERT INTO empleadoscorp 
     (nombre, edad, salario, correo, activo)
     VALUES ($1,$2,$3,$4,$5)
     RETURNING *`,
    [nombre, edad, salario, correo, activo]
  );

  res.json(result.rows[0]);
});

// PUT
app.put("/empleados/:id", async (req, res) => {
  const { id } = req.params;
  const { nombre, edad, salario, correo, activo } = req.body;

  await pool.query(
    `UPDATE empleadoscorp 
     SET nombre=$1, edad=$2, salario=$3, correo=$4, activo=$5
     WHERE id=$6`,
    [nombre, edad, salario, correo, activo, id]
  );

  res.json({ ok: true });
});

// DELETE
app.delete("/empleados/:id", async (req, res) => {
  await pool.query(
    "DELETE FROM empleadoscorp WHERE id=$1",
    [req.params.id]
  );
  res.json({ ok: true });
});

// 👉 PÁGINA INICIAL
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/login.html"));
});

// ===== LOGIN =====
app.post("/auth/login", (req, res) => {
  const { email, password } = req.body;

  // login de prueba (luego lo conectamos a BD)
  if (email === "admin@corp.com" && password === "1234") {
    req.session.user = { email };
    return res.json({ ok: true });
  }

  res.status(401).json({ error: "Credenciales incorrectas" });
});

// ===== LOGOUT =====
app.post("/auth/logout", (req, res) => {
  req.session.destroy(() => {
    res.json({ ok: true });
  });
});

app.listen(3000, () => {
  console.log("🚀 Backend + Frontend en http://localhost:3000");
});
