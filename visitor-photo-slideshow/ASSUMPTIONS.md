# Assumptions

1. **Returning visitor identity:** email address is used as a stable identifier, normalized to lowercase and trimmed. Name alone is not unique.
2. **Extra field:** email is collected although the brief explicitly mentions name, because it reduces accidental merging of visitors with the same name.
3. **Consent:** uploader confirms they have permission from every identifiable person in each photo for public display. This checkbox records a confirmation; it cannot independently verify consent.
4. **Duration:** each photo is displayed for 8 seconds.
5. **Accepted formats:** JPEG, PNG and WebP only; GIF, SVG, HEIC and other formats are rejected.
6. **Limits:** maximum 5 MB per photo and 5 photos per request. The backend enforces the limits.
7. **Slideshow order:** photos are shown oldest-first. New uploads are appended to the queue.
8. **Returning visitors:** previous photos remain in the slideshow when the same email registers again.
9. **Concurrent uploads:** each request is independently validated and stored; photo records are sorted by creation time and ID.
10. **Storage:** local disk stores image files and MongoDB stores metadata, suitable for a local educational demo.
11. **Moderation:** the assignment does not specify moderation, so confirmed uploads are displayed. A production system should add admin review before public display.
12. **Display refresh:** the TV page polls the API every 15 seconds to discover new photos.
