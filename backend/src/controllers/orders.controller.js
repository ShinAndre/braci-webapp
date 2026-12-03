import pool from "../config/db.js";

export const createOrder = async (req, res) => {
  try {
    const { items } = req.body ?? {};
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: "An array can't be empty" });
    }

    const isValid = items.every((element) => {
      return (
        element &&
        typeof element === "object" &&
        Number.isInteger(element.productId) &&
        element.productId > 0 &&
        Number.isInteger(element.quantity) &&
        element.quantity > 0 &&
        element.quantity <= 20
      );
    });

    if (!isValid) {
      return res.status(400).json({ message: "Invalid values" });
    }
    const productIds = items.map((item) => item.productId);
    const hasDuplicates = (items) =>
      new Set(items.map((item) => item.productId)).size !== items.length;
    if (hasDuplicates(items)) {
      return res
        .status(400)
        .json({ message: "cannot use the same productId for more items" });
    }
    const [rows] = await pool.query(
      "SELECT id, price FROM products WHERE id IN (?)",
      [productIds],
    );
    if (rows.length !== productIds.length) {
      return res.status(400).json({ message: "Some products not found" });
    }
    const quantityById = new Map(
      items.map((item) => [item.productId, item.quantity]),
    );
    const totalCents = rows.reduce((acc, row) => {
      const priceCents = Math.round(Number(row.price) * 100);
      return acc + priceCents * quantityById.get(row.id);
    }, 0);
    const total = (totalCents / 100).toFixed(2);

    const priceById = new Map(rows.map((row) => [row.id, row.price]));
    const conn = await pool.getConnection();
    try {
      await conn.beginTransaction();
      const [result] = await conn.query(
        "INSERT INTO orders (user_id,tot) VALUES (?, ?)",
        [req.user.id, total],
      );
      const orderId = result.insertId;
      const arrayOrder = Array.from(quantityById.entries()).map(
        ([productId, quantity]) => [
          orderId,
          productId,
          quantity,
          priceById.get(productId),
        ],
      );
      await conn.query(
        "INSERT INTO order_items (order_id, product_id, quantity, unit_price) VALUES ?",
        [arrayOrder],
      );
      await conn.commit();
      res.status(201).json({ id: orderId, total: total });
    } catch (error) {
      console.error(error);
      await conn.rollback();
      res.status(500).json({ message: "error" });
    } finally {
      conn.release();
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "error" });
  }
};

export const getOrders = async (req, res) => {
  try {
    const userOrderId = req.user.id;
    const [rows] = await pool.query(
      "SELECT id,tot,state,created_at from orders WHERE user_id = ? ORDER BY created_at DESC,id DESC",
      [userOrderId],
    );
    if (rows.length === 0) {
      return res.status(200).json([]);
    }
    const orderIds = rows.map((item) => item.id);
    const [itemRows] = await pool.query(
      "SELECT oi.order_id,oi.product_id,p.name,oi.quantity,oi.unit_price FROM order_items oi JOIN products p ON p.id = oi.product_id WHERE oi.order_id IN (?)",
      [orderIds],
    );

    const result = rows.map((order) => ({
      ...order,
      items: itemRows.filter((row) => row.order_id === order.id),
    }));
    return res.status(200).json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "error" });
  }
};
