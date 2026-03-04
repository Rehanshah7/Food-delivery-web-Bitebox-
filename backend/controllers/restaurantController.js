import restaurantModel from "../models/restaurantModel.js";
import fs from "fs";
import nodemailer from "nodemailer";

const addHotel = async (req, res) => {
    let { restro_name, food_name, avg_price, description, location } = req.body;
    let new_restro_image = `${req.file.filename}`;
    const restaurant = new restaurantModel({
        restro_name,
        food_name,
        avg_price,
        restro_image: new_restro_image,
        description,
        location,
    });
    try {
        await restaurant.save();
        res.json({ success: true, message: "Restaurant added successfully" });
    } catch (err) {
        res.json({ success: false, message: "Error" });
    }
};

const listHotel = async (req, res) => {
    try {
        const restaurants = await restaurantModel.find({});
        res.json({ success: true, data: restaurants });
    }
    catch (err) {
        res.json({ success: false, message: "Error" });
    }
};

const removeHotel = async (req, res) => {
    try {
        const restaurant = await restaurantModel.findById(req.body.id);
        fs.unlink(`uploads/${restaurant.restro_image}`, () => { });

        await restaurantModel.findByIdAndDelete(req.body.id);
        res.json({ success: true, message: "Restaurant removed" });
    } catch (err) {
        res.json({ success: false, message: "Error" });
    }
};

const bookHotel = async (req, res) => {
    const { firstName, lastName, email, phoneNumber, dateTime, totalPeople, tableNumber, restaurantName, specialOccasion } = req.body;
    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.GMAIL,
            pass: process.env.APP_PASSWORD,
        },
    });
    const mailOptions = {
        from: process.env.EMAIL,
        to: email,
        subject: "Booking Confirmation",
        html: `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Booking Confirmation</title>
</head>
<body style="font-family: Arial, sans-serif; background-color: #f4f4f4; margin: 0; padding: 0;">
  <table align="center" width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; padding: 20px; border-radius: 8px; box-shadow: 0 2px 5px rgba(0,0,0,0.1);">
    <tr>
      <td style="text-align: center; padding: 20px 0;">
        <h1 style="color: #333;">Booking Confirmed!</h1>
      </td>
    </tr>
    <tr>
      <td>
        <p style="font-size: 16px; color: #555;">Dear <strong>${firstName} ${lastName}</strong>,</p>
        <p style="font-size: 16px; color: #555;">
          We are pleased to confirm your booking at <strong>${restaurantName}</strong>.
        </p>
        <table width="100%" cellpadding="5" cellspacing="0" style="margin: 20px 0; background-color: #f9f9f9; border-radius: 6px;">
          <tr>
            <td style="font-size: 16px; color: #333;"><strong>Guests:</strong></td>
            <td style="font-size: 16px; color: #555;">${totalPeople}</td>
          </tr>
          <tr>
            <td style="font-size: 16px; color: #333;"><strong>Date & Time:</strong></td>
            <td style="font-size: 16px; color: #555;">${dateTime}</td>
          </tr>
          <tr>
            <td style="font-size: 16px; color: #333;"><strong>PhoneNumber:</strong></td>
            <td style="font-size: 16px; color: #555;">${phoneNumber}</td>
          </tr>
          <tr>
            <td style="font-size: 16px; color: #333;"><strong>Table Number:</strong></td>
            <td style="font-size: 16px; color: #555;">${tableNumber}</td>
          </tr>
        </table>
        <p style="font-size: 16px; color: #555;">
          If you have any questions or need to make changes to your reservation, please contact us.
        </p>
        <p style="font-size: 16px; color: #555;">
          Thank you for choosing <strong>${restaurantName}</strong>! We look forward to serving you.
        </p>
      </td >
    </tr >
    <tr>
        <td style="text-align: center; padding-top: 30px;">
            <p style="font-size: 14px; color: #aaa;">&copy; ${new Date().getFullYear()} ${restaurantName}. All rights reserved.</p>
        </td>
    </tr>
  </table >
</body >
</html >
    `,
    };
    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            return res.json({ success: false, message: "Error" });
        } else {
            return res.json({ success: true, message: "Booking confirmed" });
        }
    });
};

export { addHotel, listHotel, removeHotel, bookHotel };;