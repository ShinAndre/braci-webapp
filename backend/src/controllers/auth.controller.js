import pool from "../config/db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body ?? {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const normalizedPassword = password.normalize("NFC")
    const passwordRegex = /^(?=.*\p{Lu})(?=.*\p{Ll})(?=.*\p{Nd})(?=.*[^\p{L}\p{N}\s]).{12,}$/u;
    const isValid =
      typeof name === "string" &&
      name.trim().length > 0 &&
      name.trim().length <= 255 &&
      typeof email === "string" &&
      email.length <= 255 &&
      emailRegex.test(email) &&
      typeof password === "string" &&
      Buffer.byteLength(password) <= 72 &&
      passwordRegex.test(normalizedPassword);
    if (!isValid) {
      return res
        .status(400)
        .json({ message: "Invalid name,email or password" });
    }
    const cleanEmail = email.trim().toLowerCase();
    const cleanName = name.trim();
    const [rows] = await pool.query("SELECT id from users WHERE email = ?", [
      cleanEmail,
    ]);
    if (rows.length > 0) {
      return res
        .status(409)
        .json({ message: "Email already in use,try another" });
    }
    const passwordHash = await bcrypt.hash(password, 10);
    const [result] = await pool.query(
      "INSERT INTO users (name,email,password_hash) VALUES (?,?,?)",
      [cleanName, cleanEmail, passwordHash],
    );
    res.status(201).json({
      id: result.insertId,
      name: cleanName,
      email: cleanEmail,
    });
  } catch (error) {
    console.error(error);

    if (error.code === "ER_DUP_ENTRY") {
      return res
        .status(409)
        .json({ message: "Another request with the same email" });
    }

    res.status(500).json({ message: "Error" });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body ?? {};
    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email.trim() ||
      !password
    ) {
      return res.status(400).json({ message: "Invalid email or password" });
    }
    const cleanEmail = email.trim().toLowerCase();
    const [rows] = await pool.query(
      "SELECT id,name,email,password_hash from users WHERE email = ?",
      [cleanEmail],
    );
    if (rows.length === 0) {
      return res.status(401).json({ message: "Credentials not valid" });
    }

    const passwordHash = await bcrypt.compare(password, rows[0].password_hash);
    if (!passwordHash) {
      return res.status(401).json({ message: "Credentials not valid" });
    }
    const token = jwt.sign({ id: rows[0].id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });
    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 1000,
    });
    res.status(200).json({
      user: { id: rows[0].id, name: rows[0].name, email: rows[0].email },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error" });
  }
};

export const me = async (req, res) => {
  try {
    const userId = req.user.id;
    const [rows] = await pool.query(
      "SELECT id,name,email from users WHERE id = ?",
      [userId],
    );
    if (rows.length === 0) {
      return res.status(404).json({ message: "Not found" });
    }
    res.status(200).json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error" });
  }
};

export const logout = (req, res) => {
  res.clearCookie("token", {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production"
    })
  res.status(200).json({ message: "Logged out successfully" });
};
