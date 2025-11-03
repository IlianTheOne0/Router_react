import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import countriesData from "../../../assets/data/countries.json"

import "../styles/CountriesList.css";

function CountriesList()
{
	const [countries, setCountries] = useState([]);

	useEffect(() => { setCountries(countriesData); }, []);

	return (
		<main className="countries_list-container">
			<h3>Countries List</h3>

			<ul>
				{
					countries.slice(0, 3).map
					(
						country => (<Link className="item" to={`/countries/${country.id}`} key={country.id}><li>{country.name}</li></Link>)
					)
				}
			</ul>
		</main>
	);
}

export default CountriesList;