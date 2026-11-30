# AI Log

> Update this log to reflect the prompts you actually used and the corrections you personally verified. Be ready to explain every item in a demo.

## Key prompts / interactions
1. **Architecture:** “Plan a Visitor Photo Slideshow app from the assignment requirements. Include returning visitor identity, consent, upload limits and concurrent uploads.”  
   **Used:** React frontend, Express API, MongoDB metadata and local demo file storage.
2. **Visitor registration:** “Create an API that finds or creates a visitor using a normalized email address.”  
   **Used:** lowercase/trimmed email and a unique database index.
3. **Upload form:** “Build a responsive React form for name, email, photos and explicit public-display consent.”  
   **Used:** required fields, selected-file list and upload feedback.
4. **File validation:** “Validate photo type, extension, file size and count on the server.”  
   **Used:** Multer file filter and request limits.
5. **Slideshow:** “Build a full-screen slideshow that advances every eight seconds and refreshes for new uploads.”  
   **Used:** TV display route, timer and periodic API polling.
6. **Concurrent uploads:** “Explain how multiple visitor uploads can be queued without overwriting each other.”  
   **Used:** unique stored filenames and separate MongoDB photo records.
7. **Documentation:** “Generate architecture, assumptions and a test plan based on the implementation.”  
   **Used:** documentation files in this repository.
8. **Review:** “Review the code for security and requirement gaps.”  
   **Action:** checked that validation exists on the backend, not only in the browser.

## AI mistakes identified and corrected
### Mistake 1 — Client-side-only validation
- **Problem in the initial approach:** relying only on React file checks.
- **Why it is wrong:** a user can bypass the browser and call the API directly.
- **Correction:** added server-side Multer file type, size and count restrictions.

### Mistake 2 — Matching visitors by name
- **Problem in the initial approach:** name was suggested as the returning visitor key.
- **Why it is wrong:** two people can share a name and capitalization/spelling can differ.
- **Correction:** use normalized email as the unique identifier and keep name as display text.

## Reflection
AI helped scaffold components and documentation, but the output needs human review. In particular, the consent checkbox is only a recorded uploader confirmation, not proof of permission from everyone pictured. Local disk storage and public static image URLs are appropriate only for a controlled classroom demo.
