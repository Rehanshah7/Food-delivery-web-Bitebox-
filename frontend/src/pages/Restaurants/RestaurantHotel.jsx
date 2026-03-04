import React, { useContext, useState } from "react";
import "./RestaurantHotel.css";
import { Link, useParams } from "react-router-dom";
import { assets } from "../../assets/assets";
import { StoreContext } from "../../context/StoreContext";
import hotel_1_1 from "../../assets/hotel_1_1.jpg";
import hotel_1_2 from "../../assets/hotel_1_2.jpg";
import hotel_1_3 from "../../assets/hotel_1_3.jpg";
import axios from "axios";
import { toast } from "react-toastify";

const RestaurantHotel = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    totalPeople: 0,
    specialOccasion: "",
    dateTime: "",
    phoneNumber: "",
    tableNumber: 0,
    restaurantName: "",
  });
  const [promoCode, setPromoCode] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    const tableNumber = document.querySelector(".table-number").innerText;
    const response = await axios.post(
      "http://localhost:8080/api/restaurant/bookHotel",
      {
        ...formData,
        tableNumber: parseInt(tableNumber),
        restaurantName: restaurant.restro_name, // Get restaurant name from context
      }
    );

    if (response.data.success) {
      toast.success(response.data.message);
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        totalPeople: 0,
        specialOccasion: "",
        dateTime: "",
        phoneNumber: "",
        tableNumber: 0,
        restaurantName: "",
      });
    } else {
      toast.error(response.data.message);
    }
  };
  const { id } = useParams();
  const { restro_list } = useContext(StoreContext);
  const restaurant = restro_list.find((item) => item._id === id);
  if (!restaurant) {
    return (
      <div style={{ textAlign: "center", padding: "50px" }}>
        <h2>Loading...</h2>
      </div>
    );
  }
  const print = () => {
    let x = document.querySelector(".number").value;
    let p = document.querySelector(".total-people");
    p.innerText = x;
    let para = document.querySelector(".table-number");
    para.innerText = Math.floor(Math.random() * 15) + 1;
  };
  const displayImage = () => {
    const fix = document.querySelector(".fixed-image");
    fix.style.display = "block";
  };
  const displayImageNone = () => {
    const fix = document.querySelector(".fixed-image");
    fix.style.display = "none";
  };
  const showImage1 = () => {
    const fix = document.querySelector(".fixed-image");
    const elem1 = document.querySelector("#elem1");
    const image = elem1.getAttribute("data-image");
    fix.style.backgroundImage = `url(${image})`;
  };
  const showImage2 = () => {
    const fix = document.querySelector(".fixed-image");
    const elem2 = document.querySelector("#elem2");
    const image = elem2.getAttribute("data-image");
    fix.style.backgroundImage = `url(${image})`;
  };
  const showImage3 = () => {
    const fix = document.querySelector(".fixed-image");
    const elem3 = document.querySelector("#elem3");
    const image = elem3.getAttribute("data-image");
    fix.style.backgroundImage = `url(${image})`;
  };
  const showImage4 = () => {
    const fix = document.querySelector(".fixed-image");
    const elem4 = document.querySelector("#elem4");
    const image = elem4.getAttribute("data-image");
    fix.style.backgroundImage = `url(${image})`;
  };
  const showImage5 = () => {
    const fix = document.querySelector(".fixed-image");
    const elem5 = document.querySelector("#elem5");
    const image = elem5.getAttribute("data-image");
    fix.style.backgroundImage = `url(${image})`;
  };
  const showImage6 = () => {
    const fix = document.querySelector(".fixed-image");
    const elem6 = document.querySelector("#elem6");
    const image = elem6.getAttribute("data-image");
    fix.style.backgroundImage = `url(${image})`;
  };
  return (
    <>
      <div className="fixed-image"></div>
      <div className="upper">
        <div className="hotel-left-side">
          <h3>It&apos;s not just Food, It&apos;s an Experience.</h3>
          <a href="#menu">
            <button className="one">View Menu</button>
          </a>
          <a href="#hotel-form">
            <button className="two">Book A Table</button>
          </a>
          <Link to="/restaurants">
            <p className="para">
              To view our other restaurants click here
              <i
                className="fa-solid fa-arrow-right"
                style={{ marginLeft: "10px" }}
              ></i>
            </p>
          </Link>
        </div>
        <div className="hotel-right-side">
          {restaurant?.restro_image && (
            <img
              src={`http://localhost:8080/images/${restaurant.restro_image}`}
              alt={restaurant.restro_name}
            />
          )}
          <img src={hotel_1_1} alt={restaurant.restro_name} />
          <img src={hotel_1_2} alt={restaurant.restro_name} />
          <img src={hotel_1_3} alt={restaurant.restro_name} />
        </div>
      </div>
      <hr />
      <div className="moving-text">
        <div className="con">
          <h3>Welcome</h3>
          <div className="gola"></div>
          <h3>to</h3>
          <div className="gola"></div>
          <h3>{restaurant.restro_name}</h3>
          <div className="gola"></div>
        </div>
        <div className="con">
          <h3>Welcome</h3>
          <div className="gola"></div>
          <h3>to</h3>
          <div className="gola"></div>
          <h3>{restaurant.restro_name}</h3>
          <div className="gola"></div>
        </div>
        <div className="con">
          <h3>Welcome</h3>
          <div className="gola"></div>
          <h3>to</h3>
          <div className="gola"></div>
          <h3>{restaurant.restro_name}</h3>
          <div className="gola"></div>
        </div>
      </div>
      <div className="middle-text">
        <p>{restaurant.description}</p>
      </div>
      <div
        className="menu"
        id="menu"
        onMouseEnter={displayImage}
        onMouseLeave={displayImageNone}
      >
        <div
          className="elem"
          id="elem1"
          onMouseEnter={showImage1}
          data-image={assets.pizza}
        >
          <div className="overlay"></div>
          <h2>Pizza</h2>
        </div>
        <div
          className="elem"
          id="elem2"
          onMouseEnter={showImage2}
          data-image={assets.chinese}
        >
          <div className="overlay"></div>
          <h2>Chinese</h2>
        </div>
        <div
          className="elem"
          id="elem3"
          onMouseEnter={showImage3}
          data-image={assets.spanish}
        >
          <div className="overlay"></div>
          <h2>Spanish</h2>
        </div>
        <div
          className="elem"
          id="elem4"
          onMouseEnter={showImage4}
          data-image={assets.cake}
        >
          <div className="overlay"></div>
          <h2>Cake</h2>
        </div>
        <div
          className="elem"
          id="elem5"
          onMouseEnter={showImage5}
          data-image={assets.burger}
        >
          <div className="overlay"></div>
          <h2>Burger</h2>
        </div>
        <div
          className="elem"
          id="elem6"
          onMouseEnter={showImage6}
          data-image={assets.french_fries}
        >
          <div className="overlay"></div>
          <h2>French Fries</h2>
        </div>
      </div>
      <div className="hotel-form" id="hotel-form">
        <form className="placeorder">
          <div className="place-order-left">
            <p className="title">Book Your Table</p>
            <div className="multi-fields">
              <input
                type="text"
                placeholder="First name"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
              />
              <input
                type="text"
                placeholder="Last name"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                required
              />
            </div>
            <input
              type="email"
              placeholder="Email addresss"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <input
              className="number"
              type="number"
              placeholder="Total number of peoples"
              min={1}
              max={12}
              onInput={print}
              name="totalPeople"
              value={formData.totalPeople}
              onChange={handleChange}
              required
            />
            <input
              list="special-occasions"
              name="specialOccasion"
              value={formData.specialOccasion}
              onChange={handleChange}
              id="browser"
              placeholder="Choose an special occasions"
              required
            />
            <datalist id="special-occasions">
              <option value="Anniversary" />
              <option value="Wedding" />
              <option value="Birthday's" />
              <option value="Farewell" />
              <option value="Engagement" />
              <option value="Graduation" />
              <option value="Bachelor's Party" />
              <option value="Baby Shower" />
              <option value="Other" />
            </datalist>
            <div className="multi-fields">
              <input
                type="datetime-local"
                placeholder="date-time"
                style={{ color: "grey" }}
                name="dateTime"
                value={formData.dateTime}
                onChange={handleChange}
                required
              />
              <input
                type="phone"
                placeholder="Phone number"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleChange}
                required
              />
            </div>
            <input
              type="submit"
              value="Submit"
              onClick={handleSubmit}
              style={{
                color: "white",
                backgroundColor: "Tomato",
                cursor: "pointer",
                border: "none",
              }}
            />
          </div>
          <div className="place-order-right">
            <div className="cart-total">
              <h2>Booking Information</h2>
              <div>
                <div className="cart-total-details">
                  <p>Table number</p>
                  <p className="table-number">{}</p>
                </div>
                <hr />
                <div className="cart-total-details">
                  <p>Total People</p>
                  <p className="total-people">{}</p>
                </div>
                <hr />
                <div className="cart-total-details">
                  <b>Advanced Payment</b>
                </div>
              </div>
              <button style={{ padding: "10px", fontSize: "15px" }}>
                PROCEED TO PAYMENT
              </button>
            </div>
            <div className="cart-promo-code">
              <div>
                <p>If you have a discount coupon, Enter it here</p>
                <div className="cart-promo-code-input">
                  <input
                    type="text"
                    placeholder="discount coupon"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                  />
                  <button style={{ cursor: "pointer" }}>Submit</button>
                </div>
              </div>
              <div className="available-coupons">
                <div className="coupon-container">
                  <div className="coupon">
                    <div className="coupon-left">
                      <h4>SPECIAL50</h4>
                      <p>Weekend offer</p>
                    </div>
                    <div className="coupon-right">
                      <span>$2</span>
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText("SPECIAL50");
                          setPromoCode("SPECIAL50");
                          toast.success("Coupon code copied!");
                        }}
                      >
                        Redeem
                      </button>
                    </div>
                  </div>
                  <div className="coupon">
                    <div className="coupon-left">
                      <h4>DINNER25</h4>
                      <p>Dinner special</p>
                    </div>
                    <div className="coupon-right">
                      <span>25%</span>
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText("DINNER25");
                          setPromoCode("DINNER25");
                          toast.success("Coupon code copied!");
                        }}
                      >
                        Redeem
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </form>
        <hr />
        <div className="contact-with-map">
          <div className="contact-us">
            <h2>Contact Us : </h2>
            <div className="contact-us-details">
              <button className="two">
                <i className="fa-solid fa-phone"></i> : +123 456 7890
              </button>
              <button className="two">
                <i className="fa-solid fa-envelope"></i> :{" "}
                {restaurant.restro_name}
                @example.com
              </button>
              <button className="two">📍{restaurant.location}</button>
            </div>
            <div className="social-icons">
              <i className="fa-brands fa-facebook icons"></i>
              <i className="fa-brands fa-x-twitter icons"></i>
              <i className="fa-brands fa-linkedin icons"></i>
              <i className="fa-brands fa-instagram icons"></i>
            </div>
          </div>
          <div className="restaurant-map">
            <h2>Find Us Here</h2>
            <div
              style={{
                position: "relative",
                paddingBottom: "56.25%",
                height: 0,
                overflow: "hidden",
              }}
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.5177221976624!2d72.50297077509244!3d23.04147357916046!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e9b4447500eff%3A0x240c882691201659!2sSindhubhavan%20Rd%2C%20Ahmedabad%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1745906874012!5m2!1sen!2sin"
                width="600"
                height="450"
                style={{
                  border: 0,
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
      <hr />
    </>
  );
};

export default RestaurantHotel;
