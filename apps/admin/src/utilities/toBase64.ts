const toBase64 = (file: File): Promise<string> =>
	new Promise((resolve, reject) => {
		const reader = new FileReader();

		reader.readAsDataURL(file);

		reader.onload = () => resolve(reader.result as string);
		reader.onerror = (error) => reject(error);
	});

export const b64toBlob = (base64: string) =>
	fetch(base64).then((res) => res.blob());

export const isBase64 = (base64Str: string) => base64Str.includes('base64');

export default toBase64;
