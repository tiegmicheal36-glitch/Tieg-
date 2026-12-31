# Backend API contract

The frontend keeps the API routes that were already used by the Mount Zion City app. Configure `VITE_API_URL` as the public Railway API base URL, including `/api` when required by that backend. The frontend never contains database credentials or server secrets.

## Existing routes used by the frontend

These routes were already present in the frontend integration:

| Method | Path | Use |
| --- | --- | --- |
| `POST` | `/auth/login` | Sign in; expected response contains `token` and `user` |
| `POST` | `/auth/register` | Create an account with name, email, password, country, city, gender, age and estate |
| `GET`, `POST` | `/lessons` | Visitor Class content |
| `GET`, `POST` | `/broadcasts` | Broadcast content |
| `GET`, `POST` | `/community` | Community records and post submissions |
| `GET`, `POST` | `/estates` | Estate content |
| `GET`, `POST` | `/courses` | School/course content |
| `GET`, `POST` | `/housing` | Housing records |
| `GET`, `POST` | `/businesses` | Business records |
| `GET`, `POST` | `/support` | Support records |
| `GET`, `POST` | `/bank` | Bank records |
| `GET`, `POST` | `/white-house` | White House content |
| `GET`, `POST` | `/coins` | Coin records |
| `GET`, `POST` | `/applications` | City Gate applications |

List responses may be a direct array or an object with an `items`, `records`, `lessons`, `courses` or `data` array. The frontend only renders values returned by the backend.

## Endpoints needed to complete requested features

These features are not implemented as working backend operations because no corresponding backend route or request/response contract was included in the existing project:

- Password reset and password change.
- Profile updates and profile picture upload.
- Notifications, unread state and mark-as-read.
- Examination catalog, question sets, timer configuration, submissions, results and history.
- Persistent media upload, replacement, deletion, progress/status and destination assignment.
- Admin user management, administrator management, department-level authorization, audit logs and reports. Admin user responses should include an authorized `departments` list for the frontend to show scoped admin tools; the backend must still enforce permissions on every request.
- Housing applications, landlord/tenant dashboards, rent records, financial account types, loans and assistance, salary/pension and donations.
- Business registration, product/listing management and image upload.
- Community comments, reactions, replies and member-profile lookup.

Provide and document those Railway API contracts before enabling their submit actions. Media must be stored by the backend on the configured persistent volume; the frontend currently offers no permanent media upload or local-storage substitute. The backend must enforce authentication, role permissions, validation, age/guardian requirements and CORS.
