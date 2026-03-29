import express from "express";
import { authenticate } from "../middlewares/auth.middleware.js";
import { markAsPaid, createPayment, getPayment } from "../controllers/payment.controller.js";

const router = express.Router();

router.post("/", authenticate, createPayment);
router.post("/:id/pay", authenticate, markAsPaid);
router.get("/:id", authenticate, getPayment);


export default router;