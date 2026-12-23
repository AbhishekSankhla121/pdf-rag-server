
import { PDFParse } from "pdf-parse";
import { readFile } from "node:fs/promises";

export const loadPdf = async (filePath) => {
    const buffer = await readFile(filePath);

    const parser = new PDFParse({
        data: new Uint8Array(buffer),
    });

    try {
        const result = await parser.getText();

        const text = result.pages
            .map(page => page.text)
            .join("\n\n")
            .trim();

        if (!text) {
            throw new Error("No readable text found in PDF");
        }

        console.log("Extracted PDF text length:", text.length);

        return text;

    } catch (error) {
        console.error("Error while loading PDF:", error);
        throw error;
    } finally {
        await parser.destroy();
    }
};
