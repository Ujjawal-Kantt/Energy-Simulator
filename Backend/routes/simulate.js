import express from "express";
import { runSimulation } from "../controllers/simulateController.js";
const router = express.Router();
router.post("/", runSimulation);
export default router;
