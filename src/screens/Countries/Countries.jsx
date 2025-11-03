import { useState, useEffect } from "react";

import HeadingOfPage from "../../components/HeadingOfPage";
import CountryItem from "./components/CountryItem";

import "./styles/Countries.css";

import countriesData from "../../assets/data/countries.json";

function Countries()
{
	const [countries, setCountries] = useState([]);

	useEffect(() => { setCountries(countriesData); }, []);

	return (
		<main className="countries-container">
			<HeadingOfPage title="Countries"/>
			

			<div className="countries-list">
				{
					countries.map(country => (<CountryItem country={country} key={country.id}/>))
				}
			</div>
		</main>
	);
}

export default Countries;