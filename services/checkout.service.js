import { db } from "../database/pgdb-config.js";
import { sendWebhook } from "../webhook/webhook.sender.js";

// ── Get payment by ID ─────────────────────────────────────────────
export const getPaymentById = (id) => {
  return new Promise((resolve, reject) => {
    db.query("SELECT * FROM payments WHERE id=?", [id], (err, results) => {
      if (err) return reject(err);
      resolve(results[0] || null);
    });
  });
};

// ── Compute VAT breakdown for the checkout view ───────────────────
export const computeAmountBreakdown = (amount) => {
  const total         = parseFloat(amount);
  const subtotalExVat = (total / 1.12).toFixed(2);
  const vatAmount     = (total - parseFloat(subtotalExVat)).toFixed(2);
  const [whole, cents] = total.toFixed(2).split(".");

  return { subtotalExVat, vatAmount, whole, cents };
};

// ── Mark payment as paid and send webhook ─────────────────────────
export const markPaymentPaid = (id) => {
  return new Promise((resolve, reject) => {
    db.query(
      "UPDATE payments SET status='paid' WHERE id=?",
      [id],
      async (err) => {
        if (err) return reject(err);

        const payment = await getPaymentById(id);
        await sendWebhook(payment.callback_url, {
          event: "payment.paid",
          payment_id: id,
        });

        resolve(payment);
      }
    );
  });
};

// ── Mark payment as failed and send webhook ───────────────────────
export const markPaymentFailed = (id) => {
  return new Promise((resolve, reject) => {
    db.query(
      "UPDATE payments SET status='failed' WHERE id=?",
      [id],
      async (err) => {
        if (err) return reject(err);

        const payment = await getPaymentById(id);
        await sendWebhook(payment.callback_url, {
          event: "payment.failed",
          payment_id: id,
        });

        resolve(payment);
      }
    );
  });
};