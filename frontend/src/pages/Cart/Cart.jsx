import React, { useContext, useState } from "react";
import "./Cart.css";
import { StoreContext } from "../../context/StoreContext";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Cart = () => {
  const {
    cartItems,
    food_list,
    removeFromCart,
    getTotalCartAmount,
    url,
    discount,
    setDiscount,
  } = useContext(StoreContext);
  const navigate = useNavigate();
  const [promoCode, setPromoCode] = useState("");

  const availableCoupons = {
    SPECIAL50: {
      type: "fixed",
      discount: 5,
      description: "Weekend offer",
    },
    WELCOME20: {
      type: "percentage",
      discount: 25,
      description: "Your special",
    },
  };

  const discountHandler = (e) => {
    e.preventDefault();

    const coupon = availableCoupons[promoCode.toString()];
    if (!coupon) {
      toast.error("Invalid coupon code!");
      return;
    }
    const subtotal = getTotalCartAmount();
    if (subtotal === 0) {
      toast.error("Add items to cart first!");
      return;
    }
    let discountAmount = 0;
    if (coupon.type === "fixed") {
      discountAmount = coupon.discount;
    } else if (coupon.type === "percentage") {
      discountAmount = (subtotal * coupon.discount) / 100;
    }
    setDiscount(discountAmount);
    toast.success(`Coupon applied! You saved $${discountAmount.toFixed(2)}`);
  };

  const getFinalAmount = () => {
    const subtotal = getTotalCartAmount();
    const deliveryFee = subtotal === 0 ? 0 : 2;
    return Math.max(0, subtotal + deliveryFee - discount);
  };

  const handleCheckout = () => {
    localStorage.setItem("cartDiscount", discount);
    navigate("/order");
  };
  return (
    <div className="cart">
      <div className="cartItems">
        <div className="cart-items-title">
          <p>Items</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <br />
        <hr />
        {food_list.map((item, index) => {
          if (cartItems[item._id] > 0) {
            console.log(item);
            return (
              <>
                <div className="cart-items-title cart-items-item" key={index}>
                  <img src={url + "/images/" + item.image} alt="" />
                  <p>{item.name}</p>
                  <p>${item.price}</p>
                  <p>{cartItems[item._id]}</p>
                  <p>${item.price * cartItems[item._id]}</p>
                  <p onClick={() => removeFromCart(item._id)} className="cross">
                    x
                  </p>
                </div>
                <hr />
              </>
            );
          }
        })}
      </div>
      <div className="cart-bottom">
        <div className="cart-total">
          <h2>Cart Totals</h2>
          <div>
            <div className="cart-total-details">
              <p>Subtotal</p>
              <p>${getTotalCartAmount()}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <p>Delivery Fee</p>
              <p>${getTotalCartAmount() === 0 ? 0 : 2}</p>
            </div>
            {discount > 0 && (
              <>
                <hr />
                <div className="cart-total-details discount">
                  <p>Discount</p>
                  <p>${discount.toFixed(2)}</p>
                </div>
              </>
            )}
            <hr />
            <div className="cart-total-details">
              <b>Total</b>
              <b>${getFinalAmount().toFixed(2)}</b>
            </div>
          </div>
          <button onClick={handleCheckout}>PROCEED TO CHECKOUT</button>
        </div>
        <div className="cart-promo-code">
          <div>
            <p>If you have a promo code, Enter it here</p>
            <div className="cart-promo-code-input">
              <input
                type="text"
                placeholder="promo code"
                value={promoCode}
                onChange={(e) => e.target.value}
                name="promoCode"
              />
              <button onClick={discountHandler} style={{ cursor: "pointer" }}>
                Submit
              </button>
            </div>
          </div>
          <div className="available-coupons">
            <div className="coupon-container cart-coupon">
              <div className="coupon">
                <div className="coupon-left">
                  <h4>SPECIAL50</h4>
                  <p>Weekend offer</p>
                </div>
                <div className="coupon-right">
                  <span>$5</span>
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
                  <h4>WELCOME20</h4>
                  <p>Your special</p>
                </div>
                <div className="coupon-right">
                  <span>25%</span>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText("DINNER25");
                      setPromoCode("WELCOME20");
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
    </div>
  );
};

export default Cart;
