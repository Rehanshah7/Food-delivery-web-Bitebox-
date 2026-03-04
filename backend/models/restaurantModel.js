import mongoose from "mongoose";

const restaurantSchema = new mongoose.Schema({
    restro_name: {
        type: String,
        required: true
    },
    food_name: {
        type: String,
        required: true
    },
    avg_price: {
        type: Number,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    restro_image: {
        type: String,
        required: true
    },
    location: {
        type: String,
        required: true
    }
});

const restaurantModel = mongoose.models.restaurant || mongoose.model("restaurant", restaurantSchema);

export default restaurantModel;