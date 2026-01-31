const express = require("express");
const pool = require("../db");
const router = express.Router();

router.get("/", async (req, res) => {
  const result = await pool.query("SELECT * FROM empleadoscorp ORDER BY id");
  res.json(result.rows);
});

router.post("/", async (req, res) => {
  const { nombre, edad, salario, correo, activo } = req.body;

  const result = await pool.query(
    `INSERT INTO empleadoscorp (nombre, edad, salario, correo, activo)
     VALUES ($1,$2,$3,$4,$5) RETURNING *`,
    [nombre, edad, salario, correo, activo]
  );

  res.json(result.rows[0]);
});

router.put("/:id", async (req, res) => {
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

router.delete("/:id", async (req, res) => {
  await pool.query("DELETE FROM empleadoscorp WHERE id=$1", [req.params.id]);
  res.json({ ok: true });
});

module.exports = router;
