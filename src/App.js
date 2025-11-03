import React from "react";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";

import pages from "./assets/data/pages.json";
import screens from "./assets/data/screens.js";

import Header from "./components/Header";

import ProfileInfo from "./screens/Profile/components/ProfileInfo";
import ProfileFood from "./screens/Profile/components/ProfileFood";

import "./assets/styles/App.css";

const RootLayout = () =>
(
	<>
		<Header/>
		<Outlet/>
	</>
);

const routes = 
[
	{
		path: "/",
		element: <RootLayout/>,
		children: pages.map
		(
			page =>
			{
				let ScreenComponent = screens[page.name.toLocaleLowerCase()];
				if (!ScreenComponent) { console.warn(`No screen found for page: ${page.name}`); ScreenComponent = screens["notFound"]; }

				if (page.path === "/") { return { index: true, element: React.createElement(ScreenComponent), id: page.id }; }
				
				const childPath = page.path.startsWith("/") ? page.path.slice(1) : page.path;

				return { path: childPath, element: React.createElement(ScreenComponent), id: page.id };
			}
		).filter(Boolean).concat
		(
			[
				{ path: "*", element: React.createElement(screens["notFound"]) },
				{ path: "/all-countries", element: React.createElement(screens["countries"]) },
				{
					path: "/countries/:countryId",
					element: React.createElement(screens["profile"]),
					children:
					[
						{ path: "info", element: React.createElement(ProfileInfo) },
						{ path: "food", element: React.createElement(ProfileFood) }
					]
				}
			]
		)
	}
];

function App()
{
	const router = createBrowserRouter(routes);

	return (
		<div className="App">
			<RouterProvider router={router}/>
		</div>
	);
}

export default App;