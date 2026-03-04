import React from "react";
import Navbar from "./components/Navbar/Navbar";
import Sidebar from "./components/Sidebar/Sidebar";
import { Routes, Route } from "react-router-dom";
import Add from "./pages/Foods/Add/Add";
import List from "./pages/Foods/Lists/List";
import Orders from "./pages/Foods/Orders/Orders";
import AddRestaurant from "./pages/Restaurants/Add/Add";
import ListRestaurant from "./pages/Restaurants/Lists/List";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const App = () => {
  return (
    <div>
      <ToastContainer />
      <Navbar />
      <hr />
      <div className="app-content">
        <Sidebar />
        <Routes>
          <Route path="/add" element={<Add />} />
          <Route path="/list" element={<List />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/addrestro" element={<AddRestaurant />} />
          <Route path="/listrestro" element={<ListRestaurant />} />
        </Routes>
      </div>
    </div>
  );
};

export default App;
