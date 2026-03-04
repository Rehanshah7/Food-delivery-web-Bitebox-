import React, { useState } from "react";
import "./Add.css";
import { assets } from "../../../assets/assets";
import axios from "axios";
import { toast } from "react-toastify";

const Add = () => {
  const url = "http://localhost:8080";
  const [image, setImage] = useState(false);
  const [data, setData] = useState({
    food_name: "",
    name: "",
    description: "",
    price: "",
    location: "",
  });

  const onChangeHandler = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setData((data) => ({ ...data, [name]: value }));
  };
  const onSubmitHandler = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("restro_name", data.name);
    formData.append("food_name", data.food_name);
    formData.append("description", data.description);
    formData.append("location", data.location);
    formData.append("avg_price", Number(data.price));
    formData.append("restro_image", image);

    const response = await axios.post(
      `${url}/api/restaurant/addhotel`,
      formData
    );
    if (response.data.success) {
      setData({
        food_name: "",
        name: "",
        description: "",
        price: "",
        location: "",
      });
      setImage(false);
      toast.success(response.data.message);
    } else {
      toast.error(response.data.message);
    }
  };

  return (
    <div className="add">
      <form className="flex-col" onSubmit={onSubmitHandler}>
        <div className="add-image-upload flex-col">
          <p>Upload Image:</p>
          <label htmlFor="image">
            <img
              src={image ? URL.createObjectURL(image) : assets.upload_area}
              alt=""
            />
          </label>
          <input
            onChange={(e) => setImage(e.target.files[0])}
            type="file"
            id="image"
            hidden
            required
          />
        </div>
        <div className="add-product-name flex-col">
          <p>Restaurant Name:</p>
          <input
            onChange={onChangeHandler}
            value={data.name}
            type="text"
            name="name"
            placeholder="Type here"
          />
          <p>Food Name:</p>
          <select
            name="food_name"
            onChange={onChangeHandler}
            value={data.food_name}
          >
            <option value="Salads">Salads</option>
            <option value="Punjabi Thali">Punjabi Thali</option>
            <option value="Full Meal">Full Meal</option>
            <option value="Sweets Box">Sweets Box</option>
            <option value="Gujarati Thali">Gujarati Thali</option>
            <option value="Coffee">Coffee</option>
            <option value="Unlimited">Unlimited</option>
            <option value="Tea & Coffee">Tea & Coffee</option>
            <option value="Unlimited Pizza">Unlimited Pizza</option>
            <option value="Taako">Taako</option>
            <option value="Burger">Burger</option>
            <option value="Chinese">Chinese</option>
            <option value="Vegie's">Vegies</option>
            <option value="All In One Thali">All In One Thali</option>
            <option value="Taako Meal">Taako Meal</option>
            <option value="Sweet 200gm">Sweet 200gm</option>
            <option value="Chocolate Bowl">Chocolate Bowl</option>
            <option value="Pizza 7-slice">Pizza 7-slice</option>
            <option value="Special Thali">Special Thali</option>
            <option value="Cholle Bhature">Cholle Bhature</option>
            <option value="Vadapav">Vadapav</option>
            <option value="Pani Puri">Pani Puri</option>
            <option value="All Type Of Chaats">All Type Of Chaats</option>
            <option value="Sweet & Namkeen">Sweet & Namkeen</option>
          </select>
        </div>
        <div className="add-product-description flex-col">
          <p>Restaurant description:</p>
          <textarea
            name="description"
            onChange={onChangeHandler}
            value={data.description}
            rows="4"
            placeholder="Write content here"
            required
          ></textarea>
        </div>
        <div className="add-location-price">
          <div className="add-location">
            <p style={{ marginBottom: "10px" }}>Location:</p>
            <input
              type="text"
              placeholder="location"
              name="location"
              value={data.location}
              onChange={onChangeHandler}
            />
          </div>
          <div className="add-price flex-col">
            <p>Product Price:</p>
            <input
              onChange={onChangeHandler}
              value={data.price}
              type="number"
              name="price"
              placeholder="$20"
            />
          </div>
        </div>
        <button type="submit" className="add-btn">
          ADD
        </button>
      </form>
    </div>
  );
};

export default Add;
