// PDF Utils
import PdfPrinter from 'pdfmake';
import { TDocumentDefinitions } from 'pdfmake/interfaces';
import filePath from 'path';
// @app
import logger from '#app/logger';

const fontsDir = filePath.join(process.cwd(), 'fonts');

export const generatePdf = (pdfContent: TDocumentDefinitions) => {
	try {
		const fonts = {
			Roboto: {
				normal: `${fontsDir}/Quicksand-Medium.ttf`,
				bold: `${fontsDir}/Quicksand-Bold.ttf`,
				italics: `${fontsDir}/Quicksand-Italic.ttf`,
				bolditalics: `${fontsDir}/Quicksand-SemiBold.ttf`,
			},
		};

		const printer = new PdfPrinter(fonts);

		const pdfDoc = printer.createPdfKitDocument(pdfContent);

		return new Promise<Buffer>((resolve, reject) => {
			const chunks: Uint8Array[] = [];

			pdfDoc.on('data', (chunk: Uint8Array) => {
				chunks.push(chunk);
			});

			pdfDoc.on('end', async () => {
				const result = Buffer.concat(chunks);

				// await writeFileAsync(fileName, result);
				logger.info('Pdf report ready');
				resolve(result);
			});

			pdfDoc.on('error', (err: Error) => {
				reject(err);
			});

			pdfDoc.end();
		});
	} catch (e) {
		logger.error(e);
		throw e;
	}
};
