import express from "express";
import Stripe from "stripe";
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Stripe with secret key from .env
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// Endpoint to create PaymentIntent
app.post("/create-payment-intent", async (req, res) => {
    try {
        const { amount, currency } = req.body;

        const paymentIntent = await stripe.paymentIntents.create({
            amount,
            currency,
        });

        res.send({ clientSecret: paymentIntent.client_secret });
    } catch (err) {
        res.status(400).send({ error: err.message });
    }
});

app.listen(3000, () => console.log("✅ Server running on port 3000"));
