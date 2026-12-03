import pool from "../config/db.js";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const subscribe = async (req, res) => {
  try {
    const email = req.body?.email;
    if (typeof email !== "string") {
      return res.status(400).json({ message: "Invalid data" });
    }
    const cleanEmail = email.trim().toLowerCase();
    if (cleanEmail.length > 255 || !emailRegex.test(cleanEmail)) {
      return res.status(400).json({ message: "Invalid data" });
    }

    await pool.query(
      "INSERT IGNORE INTO newsletter_subscribers (email) VALUES (?)",
      [cleanEmail],
    );
    res.status(201).json({ message: "subscribed" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "error" });
  }
};
