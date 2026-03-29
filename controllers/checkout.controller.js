import {
  getPaymentById,
  computeAmountBreakdown,
  markPaymentPaid,
  markPaymentFailed,
} from "../services/checkout.service.js";

// ── GET /checkout/:id ─────────────────────────────────────────────
export const getCheckoutPage = async (req, res) => {
  const { id } = req.params;
  const status = req.query.status || null;

  try {
    const payment = await getPaymentById(id);
    if (!payment) return res.status(404).send("Payment not found");

    const { subtotalExVat, vatAmount, whole, cents } = computeAmountBreakdown(
      payment.amount,
    );

    res.render("checkout", {
      payment,
      subtotalExVat,
      vatAmount,
      whole,
      cents,
      status,
    });
  } catch (err) {
    console.error(err);
    res.status(500).send("Something went wrong");
  }
};

// ── POST /checkout/:id/pay ────────────────────────────────────────
export const payCheckout = async (req, res) => {
  const { id } = req.params;

  try {
    const payment = await markPaymentPaid(id);
    res.render("success", { payment });
  } catch (err) {
    console.error(err);
    res.status(500).send("Something went wrong");
  }
};

// ── POST /checkout/:id/fail ───────────────────────────────────────
export const failCheckout = async (req, res) => {
  const { id } = req.params;

  try {
    const payment = await markPaymentFailed(id);
    res.render("failed", { payment });
  } catch (err) {
    console.error(err);
    res.status(500).send("Something went wrong");
  }
};
