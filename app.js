import express from "express";
import cors from "cors";
import path from "path";
import checkoutRoutes from "./routes/checkout.route.js";
import paymentRoutes from "./routes/payment.route.js";


const app = express();
app.set("view engine", "ejs");
app.set("views", path.join(process.cwd(), "views"));
app.use(cors());
app.use(express.json());


app.use("/api/payments", paymentRoutes);
app.use("/checkout", checkoutRoutes);

export default app;