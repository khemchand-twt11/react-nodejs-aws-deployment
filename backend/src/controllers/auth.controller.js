const pool = require("../config/db");
const { hashPassword, generateSalt } = require("../utils/crypto");

exports.register = async (req, res) => {
  const { email, password } = req.body;

  const salt = generateSalt();
  const passwordHash = hashPassword(password, salt);

  try {
    await pool.query(
      "INSERT INTO users (email, password_hash, salt) VALUES (?, ?, ?)",
      [email, passwordHash, salt]
    );
    res.status(201).json({ message: "User registered" });
  } catch (err) {
    res.status(400).json({ error: "User already exists" });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  const [rows] = await pool.query("SELECT * FROM users WHERE email = ?", [
    email,
  ]);

  if (!rows.length) {
    return res.status(401).json({ error: "Invalid credentials" });
  }

  const user = rows[0];
  const hash = hashPassword(password, user.salt);

  if (hash !== user.password_hash) {
    return res.status(401).json({ error: "Invalid credentials" });
  }

  res.json({ message: "Login successful", userId: user.id });
};
