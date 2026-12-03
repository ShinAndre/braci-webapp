import { getProducts, getProductsById } from "../controllers/products.controller.js";
import { Router } from "express";

const router = Router();

router.get("/",getProducts);
router.get("/:id",getProductsById);

export default router;