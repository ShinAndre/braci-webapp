import pool from "../config/db.js";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TYPES = ["contact", "job"];

export const createMessage = async (req, res) => {
  try {
    const { type, name, email, message } = req.body ?? {};
    const isValid =
      TYPES.includes(type) &&
      typeof name === "string" &&
      name.trim().length > 0 &&
      name.trim().length <= 255 &&
      typeof email === "string" &&
      email.trim().length <= 255 &&
      emailRegex.test(email.trim()) &&
      typeof message === "string" &&
      message.trim().length >= 10 &&
      message.trim().length <= 2000;
    if (!isValid) {
      return res.status(400).json({ message: "Invalid data" });
    }

    await pool.query(
      "INSERT INTO messages (type, name, email, message) VALUES (?, ?, ?, ?)",
      [type, name.trim(), email.trim().toLowerCase(), message.trim()],
    );
    res.status(201).json({ message: "received" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "error" });
  }
};
