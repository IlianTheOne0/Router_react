import { Link } from "react-router-dom";

import "../assets/styles/Header.css";

import pages from "../assets/data/pages.json";

function Header()
{
	return (
		<header className="header-container">
			<nav>
				{
					pages.map
					(
						page => (<Link key={page.id} to={page.path}>{page.name}</Link>)
					)
				}
			</nav>
		</header>
	);
}

export default Header;