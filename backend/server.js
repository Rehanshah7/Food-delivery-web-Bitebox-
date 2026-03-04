import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import foodRouter from "./routes/foodRoute.js";
import restaurantRouter from "./routes/restaurantsRoute.js";
import userRouter from "./routes/userRoutes.js";
import cartRouter from "./routes/cartRoutes.js";
import orderRouter from "./routes/orderRoutes.js";
import "dotenv/config";

//app config
const app = express();
const port = 8080;

//middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cors()); //backend can be access from any frontend

//database connection
connectDB();

//api endpoints
app.use("/api/food", foodRouter);
app.use("/api/restaurant", restaurantRouter);
app.use("/api/user", userRouter);
app.use("/api/cart", cartRouter);
app.use("/api/order", orderRouter);
//mounted the uploads folder to the /images path
app.use("/images", express.static("uploads"));

app.get("/", (req, res) => {
  res.send("Hello from the server!");
});

app.listen(port, () => {
  console.log(`Server running on port http://localhost:${port}`);
});
