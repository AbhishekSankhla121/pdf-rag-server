import { PDFParse } from "pdf-parse";
import { readFileSync } from "node:fs";


export const loadPdf= async(
    filePath
)=>{
    const parser = new PDFParse({
    data: new Uint8Array(readFileSync(filePath)),
  });
  try {
   const { pages } = await parser.getText();
   return pages.map((element)=> element.text)
  } catch (error) {
    console.log("error while loading pdf",error)
  }

}