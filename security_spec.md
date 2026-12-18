# Security Specification — Appointment Inquiries

## 1. Data Invariants
1. Every document in `/appointments/{appointmentId}` must match the exact `Appointment` schema (`id`, `patientName`, `phone`, `preferredDate`, `message`, `language`, `status`, `emailStatus`, `createdAt`) with no extra shadow keys.
2. `id` must match the document ID path variable `{appointmentId}` and satisfy `^[a-zA-Z0-9_-]{4,128}$`.
3. `createdAt` on creation must strictly equal server `request.time` and remain immutable on updates.
4. Public appointment creation must start with `status == 'pending'` and `emailStatus == 'queued'`.
5. Patient PII (`patientName`, `phone`, `message`) may never be read (`get`), listed (`list`), updated, or deleted by unauthenticated or non-admin users. Only verified clinic administrators (`hashtore.contact@gmail.com` or `ashiqur.shuvo.rahman@gmail.com` with `email_verified == true`) may read, list, update status, or delete records.

## 2. Adversarial Payloads Checked ("Dirty Dozen")
1. **Shadow field injection**: `{ ..., "isAdmin": true }` -> Rejected by `keys().hasOnly(...)`.
2. **Oversized patientName**: `{ "patientName": "<200 chars>" }` -> Rejected by `size() <= 120`.
3. **Oversized message (DoW)**: `{ "message": "<10000 chars>" }` -> Rejected by `size() <= 2000`.
4. **Invalid phone characters / XSS**: `{ "phone": "<script>alert(1)</script>" }` -> Rejected by phone regex.
5. **Invalid date format**: `{ "preferredDate": "18/12/2026" }` -> Rejected by `^\\d{4}-\\d{2}-\\d{2}$`.
6. **Spoofed initial status**: `{ ..., "status": "confirmed" }` -> Rejected on create (`status == 'pending'` required).
7. **Spoofed initial emailStatus**: `{ ..., "emailStatus": "sent" }` -> Rejected on create (`emailStatus == 'queued'` required).
8. **Forged client createdAt timestamp**: `{ ..., "createdAt": "2020-01-01T00:00:00Z" }` -> Rejected by `createdAt == request.time`.
9. **Mismatched ID poisoning**: Path `/appointments/abc123` with `{ "id": "xyz999" }` -> Rejected by `id == appointmentId`.
10. **Path ID poisoning**: Path `/appointments/<1KB invalid chars>` -> Rejected by `isValidId()`.
11. **Unverified admin email spoofing**: Auth token with admin email and `email_verified: false` -> Rejected by `request.auth.token.email_verified == true`.
12. **Public PII scraping**: Anonymous or non-admin `get`/`list` on `/appointments` -> Rejected by `isAdmin()`.
