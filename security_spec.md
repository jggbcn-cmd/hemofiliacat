# Security Specification & Dirty Dozen Audit

## 1. Data Invariants
1. **CMS Articles & News**: Only verified admins (`isAdmin()`) can create, update, or delete `/articles/{articleId}` and `/news/{newsId}`. Unauthenticated/public users can only `get` or `list` documents where `resource.data.published == true`.
2. **PII Isolation on Patient Inquiries**: `/inquiries/{inquiryId}` contains patient PII (`fullName`, `email`, `phone`, `message`). Public visitors may `create` an inquiry ONLY if `status == 'new'`, `consentAccepted == true`, `adminNotes == ''`, `createdAt == request.time`, `updatedAt == request.time`, and strict field bounds hold. Only `isAdmin()` can `get`, `list`, `update`, or `delete` inquiries.
3. **Push Announcements**: Only `isAdmin()` can create or delete `/push_announcements/{announcementId}`. Public users can read/list announcements.
4. **Admin Directory**: `/admins/{adminUid}` cannot be written from client SDKs (`allow write: if false`). Bootstrapped admin requires `request.auth.token.email == 'jordigil2009@gmail.com' && request.auth.token.email_verified == true`.
5. **Path Hardening & No Shadow Fields**: Every single-document operation validates `isValidId(docId)` (`^[a-zA-Z0-9_-]+$`, `<= 128` chars) and enforces `hasAll` + `hasOnly` on `create` and `affectedKeys().hasOnly(...)` on `update`.

## 2. Dirty Dozen Adversarial Payloads
1. Unauthenticated `create` on `/articles/hack` -> `PERMISSION_DENIED`
2. Non-admin signed-in `create` on `/news/fake` -> `PERMISSION_DENIED`
3. Unauthenticated `list` on `/articles` without `where('published', '==', true)` -> `PERMISSION_DENIED`
4. Public `get` or `list` on `/inquiries` (PII scraping) -> `PERMISSION_DENIED`
5. Public `create` on `/inquiries` with `status: 'answered'` (state shortcutting) -> `PERMISSION_DENIED`
6. Public `create` on `/inquiries` with `consentAccepted: false` -> `PERMISSION_DENIED`
7. Public `create` on `/inquiries` with shadow field `isAdmin: true` -> `PERMISSION_DENIED`
8. Spoofed admin email with `email_verified: false` -> `PERMISSION_DENIED`
9. Client `create` on `/admins/{uid}` (privilege escalation) -> `PERMISSION_DENIED`
10. Admin `create` on `/articles/bad` with forged `createdAt` not equal to `request.time` -> `PERMISSION_DENIED`
11. Oversized document ID (`> 128` chars) or invalid characters (`../etc`) -> `PERMISSION_DENIED`
12. Admin `update` on `/inquiries/{id}` attempting to overwrite `createdAt` or `email` -> `PERMISSION_DENIED`
