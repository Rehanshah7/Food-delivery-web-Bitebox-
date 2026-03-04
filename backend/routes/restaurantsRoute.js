import express from "express";
import multer from "multer";
import { addHotel, listHotel, removeHotel, bookHotel } from "../controllers/restaurantController.js";

const restaurantRouter = express.Router();

const storage = multer.diskStorage({
    destination: "uploads",
    filename: (req, file, cb) => {
        return cb(null, `${Date.now()}${file.originalname}`);
    }
});

const upload = multer({ storage: storage });

restaurantRouter.post("/addhotel", upload.single("restro_image"), addHotel);

restaurantRouter.get("/listhotels", listHotel);

restaurantRouter.post("/removehotel", removeHotel);

restaurantRouter.post("/bookHotel", bookHotel);

export default restaurantRouter;