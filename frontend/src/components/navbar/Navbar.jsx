// eslint-disable-next-line no-unused-vars
import React, { useContext, useState } from "react";
import "./Navbar.css"; //imported styling for navbar
import { assets } from "../../assets/assets";
import { Link, useNavigate } from "react-router-dom"; // used for navigation
import { StoreContext } from "../../context/StoreContext"; // centralized repositery
import { useGSAP } from "@gsap/react"; // gsap for animation
import gsap from "gsap";

const Navbar = ({ setShowLogin }) => {
  useGSAP(() => {
    let tl = gsap.timeline();
    tl.from(".logo", {
      y: -50,
      opacity: 0,
      duration: 0.5,
      delay: 0.8,
    });
    tl.from(".navbar-menu", {
      y: -50,
      opacity: 0,
      duration: 0.5,
    });
    tl.from(".navbar-right", {
      y: -50,
      opacity: 0,
      duration: 0.5,
    });
  });
  const [menu, setMenu] = useState("home");
  const { getTotalCartAmount, token, setToken } = useContext(StoreContext);
  const navigate = useNavigate();
  const Logout = () => {
    localStorage.removeItem("token");
    setToken("");
    navigate("/");
  };
  return (
    <div className="navbar">
      <Link to="/">
        <img src={assets.logo} alt="" className="logo" />
      </Link>
      <ul className="navbar-menu" id="navbar-menu">
        <Link
          to="/"
          onClick={() => setMenu("home")}
          className={menu === "home" ? "active" : ""}
        >
          Home
        </Link>
        <a
          href="#explore-menu"
          onClick={() => setMenu("menu")}
          className={menu === "menu" ? "active" : ""}
        >
          Menu
        </a>
        <a
          href="#app-download"
          onClick={() => setMenu("mobile-app")}
          className={menu === "mobile-app" ? "active" : ""}
        >
          Mobile-App
        </a>
        <a
          href="#footer"
          onClick={() => setMenu("contact us")}
          className={menu === "contact us" ? "active" : ""}
        >
          Contact Us
        </a>
      </ul>
      <div className="navbar-right" id="navbar-right">
        <img src={assets.search_icon} alt="" />
        <div className="navbar-basket-icon">
          <Link to="/cart">
            <img src={assets.basket_icon} alt="" />
          </Link>
          <div className={getTotalCartAmount() === 0 ? "" : "dot"}></div>
        </div>
        {!token ? (
          <button onClick={() => setShowLogin(true)}>Sign in</button>
        ) : (
          <div className="navbar-profile">
            <img src={assets.profile_icon} alt="" />
            <ul className="nav-profile-dropdown">
              <li>
                <img src={assets.bag_icon} alt="" />
                <p>Orders</p>
              </li>
              <hr />
              <li
                onClick={Logout}
                style={{ marginBottom: "0px", marginTop: "12px" }}
              >
                <img src={assets.logout_icon} alt="" />
                <p>Logout</p>
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
