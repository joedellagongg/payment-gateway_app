import { createPaymentService, getPaymentService } from "../services/payment.service.js";
import { markPaymentPaid } from "../services/payment.service.js";

export const markAsPaid = async (req, res) => {
  const payment = await markPaymentPaid(req.params.id);
  res.json(payment);
};

export const createPayment = async (req, res) => {
  try {
    const payment = await createPaymentService(req.body);
    res.json(payment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getPayment = async (req, res) => {
  const payment = await getPaymentService(req.params.id);
  console.log("Retrieve ID",req.params.id);
  
  res.json(payment);
};