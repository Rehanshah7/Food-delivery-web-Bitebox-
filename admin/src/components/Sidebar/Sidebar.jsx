import "./Sidebar.css";
import { assets } from "../../assets/assets";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="sidebar-options">
        <NavLink to="/add" className="sidebar-option">
          <img src={assets.add_icon} alt="" />
          <p>Add Items</p>
        </NavLink>
        <NavLink to="/list" className="sidebar-option">
          <img style={{ width: "25px" }} src={assets.list_icon} alt="" />
          <p>List Items</p>
        </NavLink>
        <NavLink to="/orders" className="sidebar-option">
          <img src={assets.order_icon} alt="" />
          <p>Orders</p>
        </NavLink>
        <br />
        <br />
        <br />
        <br />
        <br />
        <NavLink to="/addrestro" className="sidebar-option">
          <img src={assets.add_icon} alt="" />
          <p>Add Restaurants</p>
        </NavLink>
        <NavLink to="/listrestro" className="sidebar-option">
          <img style={{ width: "25px" }} src={assets.list_icon} alt="" />
          <p>List Restaurants</p>
        </NavLink>
        <NavLink to="/bookrestro" className="sidebar-option">
          <img src={assets.order_icon} alt="" />
          <p>Book Restaurants</p>
        </NavLink>
      </div>
    </div>
  );
};

export default Sidebar;
