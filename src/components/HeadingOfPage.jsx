import "../assets/styles/HeadingOfPage.css";

function HeadingOfPage({ title, description })
{
	return (
		<section className="heading_of_page-section">
			<h1>{title}</h1>

			{
				description === undefined ? null :
				(
					<div className="description">
					{
						description.map
						(
							(part, index) => (<p key={index}>{part}</p>)
						)
					}
					</div>
				)
			}
		</section>
	)
}

export default HeadingOfPage;