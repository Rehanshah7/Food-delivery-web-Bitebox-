//function that will add the new food item
import foodModel from "../models/foodModel.js";
import fs from "fs";

//add food item
const addFood = async (req, res) => {
    let { name, description, price, category } = req.body;
    let image_filename = `${req.file.filename}`;
    const food = new foodModel({
        name,
        description,
        price,
        category,
        image: image_filename,
    });
    try {
        await food.save();
        res.json({ success: true, message: "Food Added successfully" });
    } catch (err) {
        console.log(err);
        res.json({ success: false, message: "Error" });
    }
};

//update food item
const updateFood = async (req, res) => {
    let { id, name, description, price, category } = req.body;
    let image_filename = req.file ? `${req.file.filename}` : req.body.image;
    try {
        const food = await foodModel.findByIdAndUpdate(
            id,
            {
                name,
                description,
                price,
                category,
                image: image_filename,
            },
            { new: true }
        );
        res.json({ success: true, message: "Food updated successfully", data: food });
    } catch (err) {
        console.log(err);
        res.json({ success: false, message: "Error" });
    }
};

//all food list
const listFood = async (req, res) => {
    try {
        const foods = await foodModel.find({});
        res.json({ success: true, data: foods });
    } catch (err) {
        console.log(err);
        res.json({ success: false, message: "Error" });
    }
};

//remove food item
const removeFood = async (req, res) => {
    try {
        const food = await foodModel.findById(req.body.id);
        fs.unlink(`uploads/${food.image}`, () => { }); //delete image from upload folder

        await foodModel.findByIdAndDelete(req.body.id);
        res.json({ success: true, message: "Food removed" });
    } catch (err) {
        console.log(err);
        res.json({ success: false, messgae: "Error" });
    }
};

export { addFood, listFood, removeFood, updateFood };