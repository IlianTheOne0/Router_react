import { useNavigate } from "react-router-dom";

import "./styles/NotFound.css";

function NotFound()
{
	const navigate = useNavigate();

	return (
		<main className="NotFound-container">
			<h2>404 - Not Found</h2>
			<p>The page you are looking for does not exist</p>

			<button onClick={() => navigate("/")}>Go to Home</button>
		</main>
	);
}

export default NotFound;