import { createContext, useEffect, useState } from "react";
import axios from "axios";

export const StoreContext = createContext(null);

const storeContextProvider = (props) => {
  const url = "http://localhost:8080";
  const [cartItems, setCartItems] = useState({});
  const [token, setToken] = useState("");
  const [cartTotal, setCartTotal] = useState(0);
  const [food_list, setFood_list] = useState([]);
  const [restro_list, setRestro_list] = useState([]);
  const [discount, setDiscount] = useState(0);

  const addToCart = async (itemId) => {
    if (!cartItems[itemId]) {
      setCartItems((prev) => ({ ...prev, [itemId]: 1 }));
    } else {
      setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));
    }
    if (token) {
      await axios.post(
        `${url}/api/cart/add`,
        { itemId },
        { headers: { Authorization: `Bearer ${token}` } }
      );
    }
  };

  const removeFromCart = async (itemId) => {
    setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }));
    if (token) {
      await axios.post(
        `${url}/api/cart/remove`,
        { itemId },
        { headers: { Authorization: `Bearer ${token}` } }
      );
    }
  };

  const fecthFoodList = async () => {
    const response = await axios.get(`${url}/api/food/list`);
    setFood_list(response.data.data);
  };

  const fecthRestroList = async () => {
    const response = await axios.get(`${url}/api/restaurant/listhotels`);
    setRestro_list(response.data.data);
  };

  const loadCartData = async (token) => {
    if (token) {
      const response = await axios.get(`${url}/api/cart/list`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.data.success) {
        setCartItems(response.data.cartData);
      }
    }
  };

  useEffect(() => {
    async function loadData() {
      await fecthFoodList();
      await fecthRestroList();
      if (localStorage.getItem("token")) {
        setToken(localStorage.getItem("token"));
        await loadCartData(localStorage.getItem("token"));
      }
    }
    loadData();
  }, []);

  const getTotalCartAmount = () => {
    let total = 0;
    for (const item in cartItems) {
      const foodItem = food_list.find((food) => food._id === item);
      if (cartItems[item] > 0 && foodItem) {
        total += foodItem.price * cartItems[item];
      }
    }

    setCartTotal(total);
    return total;
  };

  const contextValue = {
    food_list,
    restro_list,
    cartItems,
    setCartItems,
    addToCart,
    removeFromCart,
    cartTotal,
    setCartTotal,
    getTotalCartAmount,
    token,
    setToken,
    url,
    discount,
    setDiscount,
  };
  return (
    <StoreContext.Provider value={contextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};

export default storeContextProvider;
