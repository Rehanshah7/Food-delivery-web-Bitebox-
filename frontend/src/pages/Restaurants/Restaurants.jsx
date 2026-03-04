import React, { useContext } from "react";
import "./Restaurants.css";
import { assets } from "../../assets/assets";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import { Link } from "react-router-dom";
import { StoreContext } from "../../context/StoreContext";

const Restaurants = () => {
  const { restro_list } = useContext(StoreContext);
  return (
    <div>
      <div className="restaurants">
        {restro_list.map((restro, index) => {
          return (
            <div key={index} className="restaurant-item">
              <Card>
                <Card.Img
                  variant="top"
                  src={`http://localhost:8080/images/${restro.restro_image}`}
                  className="image"
                />
                <Card.Body className="restaurant-item-body">
                  <div className="ratings-name">
                    <Card.Title className="name">
                      {restro.restro_name}
                    </Card.Title>
                    <Card.Img className="ratings" src={assets.rating_starts} />
                  </div>
                  <Card.Text className="description">
                    {restro.description}
                  </Card.Text>
                  <div className="button">
                    <Button variant="primary" className="location-btn">
                      📍{restro.location}
                    </Button>
                    <Link
                      to={`/restaurants/${restro._id}`}
                      className="booking-btn"
                    >
                      Book Dinning
                    </Link>
                  </div>
                  <button className="top-displayer">
                    <p>{restro.food_name}</p>
                    <p>: ${restro.avg_price}</p>
                  </button>
                </Card.Body>
              </Card>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Restaurants;
