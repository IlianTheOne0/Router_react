import { useState, useEffect } from "react";
import { Link, Outlet, useParams } from "react-router-dom";

import HeadingOfPage from "../../components/HeadingOfPage";

import countriesData from "../../assets/data/countries.json";

import "./styles/Profile.css";

function Profile()
{
	const countryId = useParams().countryId;
	const [country, setCountry] = useState(null);
	const idToFind = parseInt(countryId);

	useEffect(() => { setCountry(countriesData.find(item => item.id === idToFind)); }, [idToFind]);

	return (
		<main className="profile-container">
			{
				country ?
				(
					<>
						<HeadingOfPage title={country.name} description={[`Explore more about ${country.name} using the sections below`]}/>

						<nav>
							<button><Link to="info">Information</Link></button>
							<button><Link to="food">Food</Link></button>
						</nav>

						<Outlet context={{ country }}/>
					</>
				)
				:
				(<p>Loading country data...</p>)
			}
		</main>
	);
}

export default Profile;