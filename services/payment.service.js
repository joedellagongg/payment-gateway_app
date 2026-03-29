import { db } from "../database/pgdb-config.js";
import { v4 as uuidv4 } from "uuid";
import { sendWebhook } from "../webhook/webhook.sender.js";

export const markPaymentPaid = (id) => {
  return new Promise((resolve, reject) => {
    // 1. Update status
    db.query(
      "UPDATE payments SET status='paid' WHERE id=?",
      [id],
      (err) => {
        if (err) return reject(err);

        // 2. Get payment details
        db.query(
          "SELECT * FROM payments WHERE id=?",
          [id],
          async (err, results) => {
            if (err) return reject(err);

            const payment = results[0];
            console.log(payment.callback_url);
            

            if (!payment) {
              return reject(new Error("Payment not found"));
            }

            // 3. Send webhook
            await sendWebhook(payment.callback_url, {
              event: "payment.paid",
              payment_id: payment.id,
              amount: payment.amount,
            });

            resolve({ message: "Payment successful" });
          }
        );
      }
    );
  });
};

export const createPaymentService = (data) => {
  return new Promise((resolve, reject) => {
    const id = "pay_" + uuidv4();

    const payment = {
      id,
      amount: data.amount,
      currency: data.currency || "PHP",
      status: "pending",
      description: data.description,
      callback_url: data.callback_url,
    };

    db.query("INSERT INTO payments SET ?", payment, (err) => {
      if (err) return reject(err);

      resolve({
        ...payment,
        checkout_url: `http://localhost:5000/checkout/${id}`,
      });
    });
  });
};

export const getPaymentService = (id) => {
  return new Promise((resolve, reject) => {
    db.query("SELECT * FROM payments WHERE id = ?", [id], (err, results) => {
      if (err) return reject(err);
      resolve(results[0]);
    });
  });
};


