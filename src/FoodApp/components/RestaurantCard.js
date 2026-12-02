import {RESTAURANT_CARD_IMG_URL} from "../utils/constants.js";              
export function RestaurantCard({ avgRating, cuisines, name, cloudinaryImageId }) {

  return (
    <div className="restaurant-card">
      <img src={RESTAURANT_CARD_IMG_URL + cloudinaryImageId} alt={name} />
      <h4>{name}</h4>
      <p>Cuisines: {cuisines.join(", ")}</p>
      <p>Rating: {avgRating} stars</p>
    </div>
  );
}