/* eslint-disable no-console */
export const uploadImageToCloudinary = async (imageFile: File) => {
	try {
		// Handle Image upload
		const image = new FormData();

		image.append('file', imageFile);
		image.append('cloud_name', 'dcxw8gy33'); // Your cloudinary cloud name - Temporary cloud name
		image.append('upload_preset', 'sosjttoc'); // Your cloudinary upload preset - Temporary upload preset

		// First save image to cloudinary
		const response = await fetch(
			'https://api.cloudinary.com/v1_1/dcxw8gy33/image/upload', // Temporary cloudinary url
			{ method: 'post', body: image }
		);
		const imgData = await response.json();

		console.log({ response, imgData });
		const imageURL = imgData.url.toString();

		// return imageURL;
		return imageURL;
	} catch (error: unknown) {
		console.log(error);

		if (error instanceof Error) {
			return error.message;
		}

		return 'An error occurred';
	}
};
