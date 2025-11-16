import { Controller, Post, Body, Res } from "@nestjs/common";
import { Response } from "express";
import { DocumentService } from "./document.service";

@Controller("documents")
export class DocumentController {
  constructor(private readonly documentService: DocumentService) {}

  @Post("generate")
  async generate(@Body() body: any, @Res() res: Response) {
    const templateFile = body.templateFile || "legal-template.docx";
    const { templateFile: _, ...data } = body;

    const fileBuffer = await this.documentService.generateDoc(
      templateFile,
      data
    );

    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    );
    res.setHeader(
      "Content-Disposition",
      `attachment; filename=${templateFile.replace(".docx", "")}-generated.docx`
    );

    return res.send(fileBuffer);
  }
}
