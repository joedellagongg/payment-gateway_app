import express from "express";
// import { authenticate } from "../middlewares/auth.middleware.js";
import {
  getCheckoutPage,
  payCheckout,
  failCheckout,
} from "../controllers/checkout.controller.js";

const router = express.Router();

// GET checkout page
router.get("/:id", getCheckoutPage);

// POST pay now
router.post("/:id/pay", payCheckout);

// POST fail payment
router.post("/:id/fail", failCheckout);

export default router;