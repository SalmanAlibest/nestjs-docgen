# NestJS Document Generator

A NestJS backend feature that generates legal documents (DOCX) from structured user input using a template system.

---

## 🚀 Features

- Single API endpoint to generate legal documents
- DOCX template with placeholders
- Validation is not added globally because we can enable or customize validation based on different template-generation flows. Use DOCX format using the library docx (clean, simple, widely used in legal workflows)
- Streams the generated file directly to the client

---

## 📁 Project Structure

- /src
  -  /document
     - document.module.ts
     - document.controller.ts
     - document.service.ts
     - template-engine.ts
     - dto
       - /create-document.dto.ts
  - main.ts
- /templates
  - legal-template.docx
- README.md

---

## 🛠️ Tech Stack

- NestJS 10

---

## ▶️ Setup Instructions

1. Clone or unzip the project
2. Install dependencies:
3. Start Server

```bash
git clone <repo-url>
cd <project-folder>
npm install
npm run start:dev
```
---

## ▶️ Service Test Instructions

Run the following `curl` command to generate a legal document:

```bash
curl -X POST http://localhost:3000/documents/generate \
-H "Content-Type: application/json" \
-d '{
  "clientName": "John Doe",
  "clientAddress": "221B Baker Street",
  "effectiveDate": "2025-02-15",
  "terms": "Both parties agree to the stated conditions."
}' --output legal-agreement.docx

```

- Save Response as File:

- After the request completes, go to the “Body” tab of the response.

- Click on *** “Save Response” → “Save to a file”.

