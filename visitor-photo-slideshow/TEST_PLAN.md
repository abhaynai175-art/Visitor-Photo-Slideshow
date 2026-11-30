# Test Plan

## Automated tests
Run `cd backend && npm test`. Tests cover accepted image formats, mismatched/unsupported formats, the 5 MB boundary and the five-file request limit.

## Manual end-to-end tests

| # | Test | Steps | Expected result |
|---|---|---|---|
| 1 | New visitor | Register with a new name and email | New visitor is created |
| 2 | Returning visitor | Register again using same email with different capitalization | Existing visitor is recognized |
| 3 | Consent required | Select photos without checking consent | Upload is blocked |
| 4 | Valid upload | Upload JPG, PNG or WebP under 5 MB | Success response and photo appears on display |
| 5 | Unsupported type | Attempt PDF or SVG upload | Backend rejects it |
| 6 | Oversized file | Upload image larger than 5 MB | Backend rejects it |
| 7 | Too many photos | Send more than five photos in one request | Backend rejects the request |
| 8 | Slideshow timing | Open `/display` with multiple photos | Image advances every 8 seconds |
| 9 | Previous photos | Upload, register again with same email and upload more | Old and new photos both remain in slideshow |
| 10 | Concurrent visitors | Upload from two browser sessions | Both uploads are stored and queued |
| 11 | Empty slideshow | Open display before any upload | Empty-state message appears |
| 12 | Live refresh | Keep display open and upload a new photo | New photo appears after polling |

Record the actual date, browser, result and issues found. Do not mark a test as passed until you run it.
