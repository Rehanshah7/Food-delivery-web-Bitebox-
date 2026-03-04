import mongoose from "mongoose";

const foodSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  image: {
    type: String,
    required: false,
  },
  category: {
    type: String,
    rquired: true,
  },
});

//if the mongoose.models.food exist then it will be used otherwise creted a new one
const foodModel = mongoose.models.food || mongoose.model("food", foodSchema);

export default foodModel;
