# Architecture

## Technology choices
- **React + Vite:** responsive visitor form and separate TV display page.
- **Node.js + Express:** REST endpoints for visitor registration and photo uploads.
- **MongoDB + Mongoose:** persistent visitor and photo metadata.
- **Multer:** multipart upload handling and server-side file limits.
- **Local filesystem:** straightforward image storage for local demonstration.

## High-level diagram

```mermaid
flowchart LR
  V[Visitor browser] -->|Register and upload| UI[React application]
  TV[TV / display browser] -->|Fetch slideshow| UI
  UI -->|HTTP requests| API[Express API]
  API -->|Visitor and photo metadata| DB[(MongoDB)]
  API -->|Image files| FS[(backend/uploads)]
  UI -->|Poll for new photos| API
```

## Data model

### Visitor
| Field | Type | Purpose |
|---|---|---|
| `_id` | ObjectId | Unique visitor ID |
| `name` | String | Visitor display name |
| `email` | String | Normalized unique identity |
| `createdAt`, `updatedAt` | Date | Audit timestamps |

### Photo
| Field | Type | Purpose |
|---|---|---|
| `_id` | ObjectId | Unique photo ID |
| `visitor` | ObjectId | Visitor reference |
| `filename` | String | Generated stored filename |
| `originalName` | String | Uploaded filename |
| `mimeType` | String | Validated image MIME type |
| `size` | Number | File size in bytes |
| `consentConfirmed` | Boolean | Uploader confirmation |
| `createdAt`, `updatedAt` | Date | Queue timestamps |

## Main flow
1. Visitor submits name and email.
2. API normalizes email and finds or creates the visitor.
3. Visitor chooses photos and confirms public-display consent.
4. Backend checks file type, extension, size and file count.
5. Files are stored with generated unique filenames; metadata is inserted into MongoDB.
6. TV display fetches consent-confirmed photo URLs, sorted oldest-first.
7. Display advances every 8 seconds and polls every 15 seconds for newly uploaded photos.

## Multiple uploads
Each upload request is processed independently. Generated filenames avoid collisions. MongoDB photo documents are not overwritten. The slideshow sorts by `createdAt` and `_id` to provide a stable queue order when uploads happen close together.

## Privacy and security
Consent is mandatory, email is not returned by the public slideshow endpoint, and file restrictions are enforced by the backend. However, this demo does not include admin moderation, individual consent verification, photo deletion or retention expiry. Production deployment needs HTTPS, authentication, moderation, rate limiting, malware scanning, secure object storage and a consent withdrawal/deletion workflow.
