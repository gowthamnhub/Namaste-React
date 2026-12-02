import { RestaurantCard } from "./RestaurantCard";
// import { restaurants } from "../utils/mockData.js";
import { useState, useEffect } from "react";
import { ShimmerRestaurantCard } from "./ShimmerRestaurantCard.js";

export const Body = () => { 
    const [restaurantsList, setRestaurantsList] = useState([]);
    const [allRestaurants, setAllRestaurants] = useState([]);
    const [searchInput, setSearchInput] = useState("");
    /*
        const arr = useState(restaurants);
        const restaurantsList = arr[0];
        const setRestaurantsList = arr[1];
    */

    useEffect(() => {
        console.log("useEffect called");
        fetchData();
    }, []);

    const fetchData = async () => { 
        const response = await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=11.098425&lng=77.34832449999999&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING");
        const resData = await response.json();
        console.log("Fetched Data:", resData);
        console.log("Restaurants List:", resData?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants || []);
        setAllRestaurants(resData?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants || []);
        setRestaurantsList(resData?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants || []  );
    }

    const filterTopRatedRestaurants = () => {
        const filtered = restaurantsList.filter((restaurant) => { return restaurant.info.avgRating > 4 });
        setRestaurantsList(filtered);
        console.log("Top Rated Restaurants:", filtered);
    };

    const handleSearch = () => { 
        const searchTerm = searchInput.toLowerCase();
        if(searchTerm.trim().length === 0){
            setRestaurantsList(allRestaurants);
            return;
        }
        const filtered = allRestaurants.filter((restaurant) => {
            return restaurant.info.name.toLowerCase().includes(searchTerm);
        });
        setRestaurantsList(filtered);
    }

    if(allRestaurants.length === 0) {
        return (
            <ShimmerRestaurantCard/>
        );
    }
    else {

    return (
        <div className="body-container">
            <div className="search-bar">
                {/* <div> */}
                    <input type="text" onChange={(event) => setSearchInput(event.target.value)} 
                    placeholder="Search for food..." />
                    <button onClick={handleSearch}>Search</button>
                {/* </div> */}
                <div>
                    <button style={{ border: "1px solid #ccc", borderRadius: "5px", width: "100%", 
                    padding: "10px", cursor: "pointer", textAlign: "center", backgroundColor: "#f8f8f8" }} 
                    onClick={() => {filterTopRatedRestaurants()}}>
                        Top Rated Restaurants
                    </button>
                </div>
                
            </div>
            <div className="restaurant-container">
                {restaurantsList.map((restaurant) => {
                    const { id, cloudinaryImageId, name, cuisines, avgRating } = restaurant.info;
                    return (
                        <RestaurantCard key={id} cloudinaryImageId={cloudinaryImageId}
                            name={name} cuisines={cuisines} avgRating={avgRating} />
                    );
                })}
            </div>
            <div className="footer" style={{ backgroundColor: "lightgray", borderRadius: "5px", padding: "10px", textAlign: "center" }}>
                <p>&copy; 2024 FoodApp. All rights reserved.</p>
                <ul>
                    <li><a href="/privacy">Privacy Policy</a></li>
                    <li><a href="/terms">Terms of Service</a></li>
                </ul>
            </div>
        </div>
    );}
};
