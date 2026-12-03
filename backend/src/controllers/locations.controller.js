import pool from "../config/db.js";

export const searchLocations = async (req, res) => {
  try {
    const q = typeof req.query.q === "string" ? req.query.q.trim() : "";
    if (q.length > 50) {
      return res.status(400).json({ message: "Invalid query" });
    }

    let sql =
      "SELECT id, name, address, city, postal_code, opening_hours FROM locations";
    const params = [];
    if (q) {
      const escaped = q.replace(/[\\%_]/g, "\\$&");
      if (/^\d{1,5}$/.test(q)) {
        sql += " WHERE postal_code LIKE ?";
        params.push(`${escaped}%`);
      } else {
        sql += " WHERE city LIKE ?";
        params.push(`%${escaped}%`);
      }
    }
    sql += " ORDER BY city, name LIMIT 20";

    const [rows] = await pool.query(sql, params);
    res.status(200).json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "error" });
  }
};
