import { Injectable } from "@nestjs/common";
import * as fs from "fs";
import * as path from "path";
import PizZip from "pizzip";
import Docxtemplater from "docxtemplater";

@Injectable()
export class DocumentService {
  async generateDoc(
    templateFileName: string,
    data: Record<string, string>
  ): Promise<Buffer> {
    const templatePath = path.resolve(`./templates/${templateFileName}`);
    const content = fs.readFileSync(templatePath, "binary");

    const zip = new PizZip(content);

    const doc = new Docxtemplater(zip, {
      paragraphLoop: true,
      linebreaks: true,
      delimiters: { start: "{{", end: "}}" }, 
    });

    try {
      doc.render(data);
    } catch (error) {
      const e: any = error;
      console.error("Docxtemplater Error:", e.message, e.errors);
      throw error;
    }
    return doc.getZip().generate({ type: "nodebuffer" });
  }
}
