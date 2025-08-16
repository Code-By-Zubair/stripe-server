import express from "express";
import cors from "cors";
import Stripe from "stripe";

const app = express();
const port = process.env.PORT || 3000;

// ✅ Load your Stripe secret key from env
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// Middleware
app.use(cors());
app.use(express.json());

// ✅ Friendly root route
app.get("/", (req, res) => {
    res.send("✅ Stripe Server is running!");
});

// ✅ Create PaymentIntent
app.post("/api/create-payment-intent", async (req, res) => {
    try {
        const { amount, currency } = req.body;

        if (!amount || !currency) {
            return res.status(400).json({ error: "Amount and currency are required" });
        }

        const paymentIntent = await stripe.paymentIntents.create({
            amount,
            currency,
        });

        res.json({ clientSecret: paymentIntent.client_secret });
    } catch (error) {
        console.error("❌ Error creating PaymentIntent:", error);
        res.status(500).json({ error: error.message });
    }
});

// Start server
app.listen(port, () => {
    console.log(`🚀 Server running on port ${port}`);
});
