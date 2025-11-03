function loadImage(imagePath)
{
	if (!imagePath) { return Promise.resolve("https://developers.elementor.com/docs/assets/img/elementor-placeholder-image.png"); }

	const fetchImage = async () =>
	{
		try
		{
			const response = await fetch(imagePath);
			if (!response.ok) { throw new Error(`Failed to load image: ${response.status} ${response.statusText}`); }

			const blob = await response.blob();
			const url = URL.createObjectURL(blob);
			return url;
		}
		catch (error)
		{
			console.error("Error loading image:", error);
			return Promise.resolve("https://developers.elementor.com/docs/assets/img/elementor-placeholder-image.png");
		}
	};

	return fetchImage();
}

export default loadImage;