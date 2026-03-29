const express = require("express");
const app = express();

app.use(express.urlencoded({ extended: true }));

// Set EJS as the view engine
// Place checkout.ejs inside the /views folder
app.set("view engine", "ejs");
app.set("views", "./views");

app.get("/checkout/:id", (req, res) => {
  const id     = req.params.id;
  const status = req.query.status || null; // ?status=success | failed

  db.query("SELECT * FROM payments WHERE id = ?", [id], (err, results) => {
    if (err || results.length === 0) {
      return res.status(404).send("Payment not found");
    }

    const payment = results[0];
    const total   = parseFloat(payment.amount);

    // VAT-inclusive breakdown (12%)
    const subtotalExVat  = (total / 1.12).toFixed(2);
    const vatAmount      = (total - parseFloat(subtotalExVat)).toFixed(2);
    const [whole, cents] = total.toFixed(2).split(".");

    res.render("checkout", {
      payment,
      whole,
      cents,
      subtotalExVat,
      vatAmount,
      status,
    });
  });
});

// Redirect back with toast status after each action
app.post("/checkout/:id/pay", (req, res) => {
  const { id } = req.params;
  // ... your payment logic here ...
  res.redirect(`/checkout/${id}?status=success`);
});

app.post("/checkout/:id/fail", (req, res) => {
  const { id } = req.params;
  // ... your failure logic here ...
  res.redirect(`/checkout/${id}?status=failed`);
});
