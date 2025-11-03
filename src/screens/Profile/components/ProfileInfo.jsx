import { useState, useEffect } from "react";
import { useOutletContext } from "react-router-dom";

import loadImage from "../../../features/loadImage.js";

import "../styles/ProfileInfo.css";

function ProfileInfo()
{
	const { country } = useOutletContext();

	const [flagUrl, setFlagUrl] = useState("");
	const [capitalImageUrls, setCapitalImageUrls] = useState([]);

	useEffect
	(
		() =>
		{
			let currentUrl = null;

			loadImage(country.flag).then(url => { currentUrl = url; setFlagUrl(url); });

			return () => {if (currentUrl && currentUrl.startsWith("blob:")) { URL.revokeObjectURL(currentUrl); } };
		},
		[country.flag]
	);

	useEffect
	(
		() =>
		{
			const loadImages = async () =>
			{
				const urls = await Promise.all(country.capital.images.map(imagePath => loadImage(imagePath)));
				setCapitalImageUrls(urls);
				return urls;
			};

			let createdUrls = [];
			loadImages().then(urls => { createdUrls = urls; });

			return () => { createdUrls.forEach(url => { if (url && url.startsWith("blob:")) { URL.revokeObjectURL(url); } }); };
		},
		[country.capital.images]
	);

	return (
		<section className="profile-info_section">
			<h3>Information about {country.name}</h3>
			<ul>
				<li>Population: {country.info.population}</li>
				<li>Language: {country.info.language}</li>
				<li>Area: {country.info.area}</li>
				<li>Currency: {country.info.currency}</li>
			</ul>

			<img src={flagUrl} alt={`Flag of ${country.name}`} className="profile-flag"/>

			<h3>Additional Information:</h3>
			<ol>
				{
					country.additional_info.map((info, index) => (<li key={index}>{info}</li>))
				}
			</ol>

			<h3>Capital City:</h3>
			<ul>
				{
					capitalImageUrls.map((url, index) => (<li key={index}><img src={url} alt={`Capital city ${index}`} /></li>))
				}
			</ul>
		</section>
	)
}

export default ProfileInfo;