import userModel from '../models/userModel.js';

//add items to user cart
const addToCart = async (req, res) => {
    try {
        let userData = await userModel.findById(req.body.userId);
        if (!userData) {
            return res.json({ success: false, message: "User not found" });
        }

        let cartData = await userData.cartData;
        if (!cartData[req.body.itemId]) {
            cartData[req.body.itemId] = 1;
        } else {
            cartData[req.body.itemId]++;
        }
        await userModel.findByIdAndUpdate(req.body.userId, { cartData });
        res.json({ success: true, message: "Item added to the cart" });
    } catch (err) {
        res.json({ success: false, message: "Error" });
    }
};

//remove items from user cart
const removeFromCart = async (req, res) => {
    try {
        let userData = await userModel.findById(req.body.userId);
        if (!userData) {
            return res.json({ success: false, message: "User not found" });
        }
        let cartData = await userData.cartData;
        if (cartData[req.body.itemId]) {
            if (cartData[req.body.itemId] > 0) {
                cartData[req.body.itemId]--;
            }
            if (cartData[req.body.itemId] === 0) {
                delete cartData[req.body.itemId];
            }
            await userModel.findByIdAndUpdate(req.body.userId, { cartData });
            res.json({ success: true, message: "One item removed from the cart" });
        }
    } catch (err) {
        res.json({ success: false, message: "Error" });
    }
};

//get user cart data
const getUserCart = async (req, res) => {
    try {
        let userData = await userModel.findById(req.body.userId);
        if (!userData) {
            return res.json({ success: false, message: "User not found" });
        }
        let cartData = await userData.cartData;
        res.json({ success: true, cartData });
    } catch (err) {
        res.json({ success: false, message: "Error" });
    }
};

export { addToCart, removeFromCart, getUserCart };