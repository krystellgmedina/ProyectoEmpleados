const express = require("express");
const router = express.Router();

// LOGIN
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (email === "admin@corp.com" && password === "superpass") {
    req.session.user = { email };
    return res.json({ ok: true });
  }

  res.status(401).json({ error: "Credenciales incorrectas" });
});

router.post("/logout", (req, res) => {
  req.session.destroy(err => {
    if (err) {
      return res.status(500).json({ error: "Error al cerrar sesión" });
    }

    res.clearCookie("connect.sid");
    res.json({ ok: true });
  });
});

module.exports = router;
