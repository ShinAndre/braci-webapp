import { Router } from "express";
import { searchLocations } from "../controllers/locations.controller.js";

const router = Router();
router.get("/", searchLocations);

export default router;
