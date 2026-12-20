# Architecture Overview

## Technology

- Frontend: React 18, Vite, Framer Motion, Lucide.
- Backend: Node.js, Express, Mongoose/MongoDB.
- Authentication: JWT and bcrypt.
- File storage: private/local disk for complaint and advertising attachments; doctor photos use a dedicated private/public validation flow.

## Modules

1. Public website and organization pages.
2. Board-member and organization-unit public APIs.
3. Complaint submission and phone-bound public tracking.
4. Internal advertising-request submission and tracking.
5. Doctor registration and review workflow.
6. Admin dashboard and audit logs.

## RBAC

- `member`: no administrative permissions.
- `staff`: complaint and advertising operational permissions.
- `organization_admin` / `super_admin` / legacy `admin`: full administrative permissions.

Permissions must be enforced by backend middleware; frontend controls are presentation only.

## Security boundaries

- Complaint and advertising public tracking require both an unpredictable ticket ID and the registered phone number.
- Attachments are stored outside public static folders.
- Passwords are bcrypt hashed.
- JWT secret must be at least 32 characters.
- Rate limiting is enabled for public submissions and login/tracking.
- Public responses never include national IDs, private phone numbers, internal notes, or private attachment metadata.
- Audit logs record sensitive status changes and administrative CRUD operations.

## Unresolved official dependencies

- The official board, unit, member names, and hierarchy require organization approval.
- Complaint handling workflow and responsible staff need formal process approval.
- Advertising integration has intentionally not been connected to Sita because no official API documentation or authorization was provided.
- SMS provider is configurable but provider-specific integration remains deployment-specific.
