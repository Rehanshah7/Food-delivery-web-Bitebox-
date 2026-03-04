import orderModel from '../models/orderModel.js';
import userModel from '../models/userModel.js';
import Stripe from 'stripe';
import dotenv from 'dotenv';

dotenv.config();

const stripeSecretKey = process.env.STRIPE_SECRET_KEY;

// Validate if Stripe key exists
if (!stripeSecretKey) {
    throw new Error('Missing Stripe secret key. Please check your environment variables.');
}

const stripe = new Stripe(stripeSecretKey);

const placeOrder = async (req, res) => {
    const frontendUrl = "http://localhost:5173";
    try {
        // Validate request body
        if (!req.body.userId || !req.body.items || !req.body.amount) {
            return res.status(400).json({
                success: false,
                message: 'Missing required fields'
            });
        }

        const newOrder = await orderModel({
            userId: req.body.userId,
            items: req.body.items,
            amount: req.body.amount,
            address: req.body.address
        });
        await newOrder.save();

        await userModel.findByIdAndUpdate(req.body.userId, { cartData: {} });

        // Create line items with error checking
        const line_items = req.body.items.map((item) => {
            if (!item.name || !item.price) {
                throw new Error('Invalid item data');
            }
            return {
                price_data: {
                    currency: 'usd',
                    product_data: {
                        name: item.name,
                    },
                    unit_amount: Math.round(item.price * 100), // Ensure proper rounding
                },
                quantity: item.quantity || 1,
            };
        });

        // Add delivery charges
        line_items.push({
            price_data: {
                currency: 'usd',
                product_data: {
                    name: 'Delivery Charges',
                },
                unit_amount: 200, // $2.00 in cents
            },
            quantity: 1,
        });

        const session = await stripe.checkout.sessions.create({
            line_items,
            mode: 'payment',
            success_url: `${frontendUrl}/verify?success=true&orderId=${newOrder._id}`,
            cancel_url: `${frontendUrl}/verify?success=false&orderId=${newOrder._id}`,
        });

        return res.status(200).json({
            success: true,
            session_url: session.url
        });

    } catch (err) {
        console.error('Order placement error:', err);
        return res.status(err.statusCode || 500).json({
            success: false,
            message: err.message || 'Internal server error'
        });
    }
};

export { placeOrder };