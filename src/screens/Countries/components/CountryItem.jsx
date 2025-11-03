import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import loadImage from "../../../features/loadImage.js";

import "../styles/CountryItem.css";

function CountryItem({ country })
{
	const [imageUrl, setImageUrl] = useState("");

	useEffect
	(
		() =>
		{
			let currentUrl = null;

			loadImage(country.flag).then(url => { currentUrl = url; setImageUrl(url); });

			return () => {if (currentUrl && currentUrl.startsWith("blob:")) { URL.revokeObjectURL(currentUrl); } };
		},
		[country.flag]
	);

	return (
		<li className="country_item" key={country.id}>
			<img alt={country.name} src={imageUrl}/>
			<h4>{country.name}</h4>
			<p>{country.additional_info.map(info => info).join(", ").substring(0, 150)}...</p>

			<button><Link to={`/countries/${country.id}`}>Learn More</Link></button>
		</li>
	);
}

export default CountryItem;