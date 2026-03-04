import jwt from "jsonwebtoken";

// Middleware to verify JWT token
const authMiddleware = async (req, res, next) => {
    const authHeader = req.headers["authorization"];
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.json({ success: false, message: "Not authorized, Please login." });
    }

    const token = authHeader.split(" ")[1];
    try {
        const tokenDecode = jwt.verify(token, process.env.JWT_SECRET);
        req.body.userId = tokenDecode.id;
        next();
    } catch (err) {
        return res.json({ success: false, message: "Invalid token, Please login again." });
    }
};

export default authMiddleware;