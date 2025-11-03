import { useState, useEffect } from "react";

import loadImage from "../../../features/loadImage";

import "../styles/FoodItem.css";

function FoodItem({ food })
{
	const [imageUrl, setImageUrl] = useState("");

	useEffect
	(
		() =>
		{
			let currentUrl = null;

			loadImage(food.image).then(url => { currentUrl = url; setImageUrl(url); });

			return () => {if (currentUrl && currentUrl.startsWith("blob:")) { URL.revokeObjectURL(currentUrl); } };
		},
		[food.image]
	);

	return (
		<section className="food-item_card">
			<h4>{food.name}</h4>

			<img src={imageUrl} alt={`Image of ${food.name}`}/>

			<p className="food-description">{food.description}</p>

			<div className="food-details">
				<div className="components">
					<h5>Components:</h5>
					<ul>
						{food.components.map((item, index) => (<li key={index}>{item}</li>))}
					</ul>
				</div>

				<div className="steps">
					<h5>Preparation Steps:</h5>
					<ol>
						{food.steps.map((step, index) => (<li key={index}>{step}</li>))}
					</ol>
				</div>
			</div>
		</section>
	);
}

export default FoodItem;