// PDF Utils
import PdfPrinter from 'pdfmake';
import { TDocumentDefinitions } from 'pdfmake/interfaces';
import filePath from 'path';
// @app
import logger from '#app/logger';

const fontsDir = filePath.join(process.cwd(), 'fonts');

export const generatePdfInvoice = (pdfContent: TDocumentDefinitions) => {
	try {
		const fonts = {
			Roboto: {
				normal: `${fontsDir}/Arial.ttf`,
				bold: `${fontsDir}/Arial-Bold.ttf`,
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
				logger.info('Pdf Invoice ready');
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
