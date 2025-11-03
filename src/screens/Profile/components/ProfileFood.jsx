import { useOutletContext } from "react-router-dom";

import FoodItem from "./FoodItem";

import "../styles/ProfileFood.css";

function ProfileFood()
{
	const { country } = useOutletContext();

	if (!country.food || country.food.length === 0) { return (<p className="no-food-data">No food information available for {country.name}</p>); }

	return (
		<section className="profile-food_section">
			<h3>Traditional Foods of {country.name}</h3>			

			<div className="food-list">
				{
					country.food.map(food => (<FoodItem food={food} key={food.id}/>))
				}
			</div>
		</section>
	);
}

export default ProfileFood;