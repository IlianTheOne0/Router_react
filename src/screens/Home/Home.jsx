import { useNavigate } from "react-router-dom";

import HeadingOfPage from "../../components/HeadingOfPage";
import CountriesList from "./components/CountriesList";

import "./styles/Home.css";

function Home()
{
	const navigate = useNavigate();

	return (
		<main className="home-container">
			<HeadingOfPage
				title="Home"
				description=
				{
					[
						"Learn and explore various countries using the link below",
						<span key="navigation-text">
							or in the{" "}
							<button
								style=
								{
									{
										backgroundColor: "transparent",
										color: "#ffcc00",
										fontSize: "18px",
										border: "none",
										cursor: "pointer"
									}
								}
								onMouseEnter={event => { event.target.style.color = "#d6ab00ff", event.target.style.transition = "color 0.1s ease-in-out" }}
								onMouseLeave={event => { event.target.style.color = "#ffcc00" }}
								onClick={() => navigate("/countries")}
							>
									Countries
							</button>
							{" "}page
						</span>
					]
				}
			/>

			<div className="countries-list">
				<CountriesList/>
			</div>
		</main>
	);
}

export default Home;