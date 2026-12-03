import { createOrder, getOrders } from "../controllers/orders.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js"
import { Router } from "express"

const router = Router()

router.post("/" ,authMiddleware,createOrder );
router.get("/",authMiddleware,getOrders)
export default router;