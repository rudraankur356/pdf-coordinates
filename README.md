# PDF Field Placer — POC

A full-stack POC where users can **drag and drop field containers** (Buyer Signature, Date, etc.) onto a hosted PDF in the browser. The exact **PDF coordinate** (in points, with the PDF's native coordinate system) is calculated and persisted via a Spring Boot REST API backed by an **H2 in-memory database**.

---

## Architecture

```
┌─────────────────────┐      HTTP (REST)      ┌──────────────────────┐
│   React Frontend    │ ──────────────────────▶│  Spring Boot Backend │
│  (port 3000)        │                        │  (port 8080)         │
│                     │◀────────────────────── │  + H2 In-Memory DB   │
│  Left Panel:        │   JSON Responses       │                      │
│  - Draggable fields │                        │  Endpoints:          │
│                     │                        │  POST /api/placements│
│  PDF Viewer:        │                        │  GET  /api/placements│
│  - Drop zone        │                        │  PUT  /api/placements│
│  - Overlay chips    │                        │  DELETE ...          │
└─────────────────────┘                        └──────────────────────┘
```

---

## How Coordinate Calculation Works

The PDF viewer renders the PDF at a known pixel width. When a field is dropped onto the PDF:

1. The **drop position** is captured in screen pixels relative to the PDF page element.
2. A **scale factor** is computed:
   - `scaleX = PDF_WIDTH_PT / renderedWidth` (default: 612pt / 800px)
   - `scaleY = PDF_HEIGHT_PT / renderedHeight` (default: 792pt for Letter)
3. The pixel position is converted to **PDF points**:
   - `pdfX = relativeX * scaleX`
   - `pdfY = PDF_HEIGHT_PT - relativeY * scaleY`  ← Y-axis flipped (PDF origin is bottom-left)
4. These coordinates are sent to the Spring Boot API and stored in H2.

---

## Running the Backend

### Prerequisites
- Java 17+
- Maven 3.8+

### Steps

```bash
cd backend
mvn spring-boot:run
```

The backend starts on **http://localhost:8080**.

H2 console available at: **http://localhost:8080/h2-console**
- JDBC URL: `jdbc:h2:mem:pdfplacerdb`
- Username: `sa`
- Password: *(empty)*

---

## Running the Frontend

### Prerequisites
- Node.js 18+
- npm 9+

### Steps

```bash
cd frontend
npm install
npm start
```

The frontend starts on **http://localhost:3000** and proxies API calls to `http://localhost:8080`.

---

## API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/placements` | Get all placements |
| `GET` | `/api/placements/document/{docId}` | Get placements for a document |
| `GET` | `/api/placements/{id}` | Get single placement |
| `POST` | `/api/placements` | Create single placement |
| `POST` | `/api/placements/batch` | Create multiple placements |
| `PUT` | `/api/placements/{id}` | Update placement |
| `DELETE` | `/api/placements/{id}` | Delete placement |
| `DELETE` | `/api/placements/document/{docId}` | Delete all placements for a document |

### Sample Payload

```json
{
  "documentId": "sample-contract-001",
  "fieldType": "BUYER_SIGNATURE",
  "fieldLabel": "Buyer Signature",
  "xCoordinate": 243.5,
  "yCoordinate": 612.8,
  "pageNumber": 1,
  "widthPx": 160,
  "heightPx": 32
}
```

---

## Field Types

| Type | Label |
|------|-------|
| `BUYER_SIGNATURE` | Buyer Signature |
| `SELLER_SIGNATURE` | Seller Signature |
| `DATE` | Date |
| `INITIALS` | Initials |
| `TEXT_FIELD` | Text Field |
| `CHECKBOX` | Checkbox |

---

## Loading a Custom PDF

Enter any publicly accessible PDF URL in the header input and click **Load PDF**. For local PDFs, you can either:
- Serve them from the Spring Boot backend as static resources (place in `src/main/resources/static/`)
- Use a local HTTP server

---

## Notes for Production

- Replace H2 with PostgreSQL/MySQL by updating `pom.xml` and `application.properties`
- Add authentication/authorization to the API
- Add CORS configuration specific to your domain
- Consider PDF.js worker versioning alignment with `react-pdf`
