import React, { useEffect } from "react";
import "./Header.css";
import { assets } from "../../assets/assets";
import gsap from "gsap";
import { Link } from "react-router-dom";

const Header = () => {
  useEffect(() => {
    // Select cursor and header elements
    const cursor = document.querySelector(".cursor");
    const header = document.querySelector(".header");

    // Function to animate cursor on mouse movement
    const handleMouseMove = (event) => {
      gsap.to(cursor, {
        duration: 0.5,
        x: event.clientX,
        y: event.clientY,
        ease: "power1.out",
        stagger: 0.02,
      });
    };

    // Function to hide cursor on mouse leave
    const handleMouseLeave = () => {
      gsap.to(cursor, {
        scale: 0,
      });
    };

    // Function to scale and style cursor on mouse enter
    const handleMouseEnter = () => {
      gsap.to(cursor, {
        scale: 2,
        backgroundColor: "white",
        color: "tomato",
        opacity: 0.8,
        fontSize: "15px",
        padding: "4px",
        cursor: "grab",
      });
    };

    // Attach event listeners to header
    header.addEventListener("mousemove", handleMouseMove);
    header.addEventListener("mouseleave", handleMouseLeave);
    header.addEventListener("mouseenter", handleMouseEnter);

    // Animate header elements
    gsap.from("h2", {
      x: -300,
      duration: 1,
      delay: 1,
      stagger: 0.8,
      opacity: 0,
    });

    gsap.from("p", {
      x: -2000,
      delay: 3,
      opacity: 0,
      duration: 0.8,
    });

    gsap.from(".btn", {
      opacity: 0,
      scale: 0,
      delay: 3,
      duration: 0.5,
    });

    gsap.from("h6 .a", {
      y: 200,
      opacity: 0,
      duration: 0.5,
      delay: 0.5,
      stagger: 0.15,
    });

    gsap.from("h6 .b", {
      y: 200,
      opacity: 0,
      duration: 0.5,
      delay: 0.5,
      stagger: -0.15,
    });

    // Cleanup event listeners on unmount
    return () => {
      header.removeEventListener("mousemove", handleMouseMove);
      header.removeEventListener("mouseleave", handleMouseLeave);
      header.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, []);

  return (
    <>
      <div className="main">
        {/* Title Animation */}
        <h6>
          <span className="a newFont">B</span>
          <span className="a newFont">I</span>
          <span className="a newFont">T</span>
          <span className="a newFont">E</span>
          <span className="b newFont">-</span>
          <span className="b newFont">B</span>
          <span className="b newFont">O</span>
          <span className="b newFont">X</span>
        </h6>
      </div>
      <div className="header">
        {/* Background Video */}
        <video src={assets.restaurant_video} autoPlay muted loop></video>
        {/* Custom Cursor */}
        <div className="cursor">Play</div>
        {/* Header Content */}
        <div className="header-content" id="header-content">
          <div className="h2-div">
            <h2>Order your</h2>
            <h2>favourite food here</h2>
          </div>
          <div className="p-div">
            <p>
              Choose from a diverse menu featuring a delectable array of dishes
              crafted with the finest ingredients and culinary expertise. Our
              mission is to satisfy your cravings and elevate your dining
              experience, one delicious meal at a time.
            </p>
          </div>
          <button className="btn">
            <Link to="/restaurants">To view the Restaurants click here</Link>
          </button>
        </div>
      </div>
    </>
  );
};

export default Header;