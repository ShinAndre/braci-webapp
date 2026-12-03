import pool from "../config/db.js";

export const getProducts = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * from products");

    res.status(200).json(rows);
    
  } catch (error) {
    console.error(error);
    res.status(500).json({message: "error"})
  }
};

export const getProductsById = async (req, res) => {
  try {
    const productId = Number(req.params.id);
    const isValidId = Number.isInteger(productId) && productId > 0;
    if (!isValidId) {
      return res.status(400).json({ message: "Invalid id" });
    }

    const [rows] = await pool.query("SELECT * from products WHERE id = ?", [
      productId,
    ]);
    if (rows.length === 0) {
      return res.status(404).json({ message: "Not found" });
    }
    res.status(200).json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "error" });
  }
};
