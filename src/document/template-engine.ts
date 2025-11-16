
import * as fs from 'fs';
import { Document, Packer, Paragraph, TextRun } from 'docx';

export class TemplateEngine {
  static async generateFromTemplate(
    templatePath: string,
    data: Record<string, string>,
  ): Promise<Buffer> {
    const raw = fs.readFileSync(templatePath, 'utf-8');
    let replaced = raw;

    Object.entries(data).forEach(([key, value]) => {
      replaced = replaced.replace(new RegExp(`{{${key}}}`, 'g'), value);
    });

    const doc = new Document({
      sections: [
        {
          children: [
            new Paragraph({
              children: [new TextRun(replaced)],
            }),
          ],
        },
      ],
    });

    return await Packer.toBuffer(doc);
  }
}
