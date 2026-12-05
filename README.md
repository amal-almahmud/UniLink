# UniLink

## About UniLink

UniLink is a platform designed to connect KFUPM students with university opportunities and suitable teammates. Students can explore opportunities, find or create teams, and track their applications and invitations. Team leaders can manage members and applications, while publishers can share academic, research, and extracurricular opportunities with students.

## Phase 5: Back-End Implementation

Phase 5 focuses on developing a Node.js and Express.js backend connected to MongoDB, implementing RESTful APIs, and integrating the existing React frontend with the backend.

The backend supports authentication, user profiles, notifications, team management, join requests, and university opportunity management. It includes JWT authentication, request validation, authorization, and error handling.

## Features

- User registration, login, and logout
- Student dashboard
- Notifications
- Student profile and settings
- Browse and save opportunities
- Find or create a team
- Manage team applications and members
- Submit and track join requests
- Search existing university opportunities
- Create, publish, edit, withdraw, and delete opportunities
- Save opportunities as drafts
- Responsive interface for different screen sizes
- Integrating the registration form with the existing authentication API
- Extending the user schema and profile controller to support additional profile fields
- Connecting profile retrieval and updating to MongoDB
- Connecting the Notifications page to existing backend APIs
- Implementing automatic notifications for opportunity publishing and withdrawal
- Testing registration, profile persistence, and notification functionality

## Technologies Used

### Frontend

- React
- Vite
- JavaScript
- CSS
- React Router
- Lucide React

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcrypt
- dotenv
- CORS

Exact dependency versions are available in the frontend and backend `package.json` files.

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/amal-almahmud/UniLink.git
cd UniLink
```

### 2. Install dependencies

Frontend:

```bash
npm install
```

Backend:

```bash
npm --prefix server install
```

### 3. Configure environment variables

Create `server/.env` from `server/.env.example`:

```bash
cp server/.env.example server/.env
```

Configure the following variables:

```dotenv
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:5173
```

Create a `.env.local` file in the project root:

```dotenv
VITE_API_URL=http://localhost:5000
```

The frontend API URL must match the backend port. Never commit sensitive environment variables or credentials to GitHub.

### 4. Start the backend

```bash
npm --prefix server run dev
```

### 5. Start the frontend

Open another terminal in the project root:

```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend: http://localhost:5000
- Health endpoint: http://localhost:5000/api/health

## Usage

1. Start both the frontend and backend servers.
2. Open the frontend URL.
3. Log in using a registered KFUPM university email and password.
4. Navigate between the Team Seeker, Team Leader, and Opportunity Publisher areas.
5. Use the available features to manage teams, applications, profiles, notifications, and opportunities.
6. Log out when finished.

## API Documentation

**Base URL:** `http://localhost:5000`

Protected endpoints require a valid JWT token:

```http
Authorization: Bearer <token>
```

The frontend stores the JWT under the `unilinkToken` key in sessionStorage or localStorage, depending on the Remember Me option. Both storage locations are cleared on logout.

### Authentication API

**Contributor: Amal Almahmud**

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate a user and return a JWT token |

#### Register

Required information includes `fullName`, `email`, `password`, `confirmPassword`, `major`, `academicLevel`, and `acceptedTerms`.

Example response — `201 Created`:

```json
{
  "success": true,
  "message": "Account created successfully",
  "token": "JWT_TOKEN",
  "user": {}
}
```

Status codes: `201`, `400`, `409`, `500`.

#### Login

Example request:

```json
{
  "email": "student@kfupm.edu.sa",
  "password": "examplePassword"
}
```

Example response — `200 OK`:

```json
{
  "success": true,
  "message": "Login successful",
  "token": "JWT_TOKEN",
  "user": {}
}
```

Status codes: `200`, `400`, `401`, `500`.

### User Profile API

**Contributor: Amal Almahmud**

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/users/me` | Retrieve the authenticated user's profile |
| PUT | `/api/users/me` | Update the authenticated user's profile |

Example update request:

```json
{
  "fullName": "Example Student",
  "major": "Computer Science",
  "academicLevel": "junior"
}
```

Example update response — `200 OK`:

```json
{
  "success": true,
  "message": "Profile updated successfully",
  "user": {}
}
```

Status codes: `200`, `400`, `401`, `500`.

### Notifications API

**Contributor: Amal Almahmud**

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/notifications` | Retrieve user notifications |
| PUT | `/api/notifications/:id/read` | Mark one notification as read |
| PUT | `/api/notifications/read-all` | Mark all notifications as read |

Example response for retrieving notifications:

```json
{
  "success": true,
  "notifications": []
}
```

Example response for marking one notification as read:

```json
{
  "success": true,
  "message": "Notification marked as read",
  "notification": {}
}
```

Example response for marking all notifications as read:

```json
{
  "success": true,
  "message": "All notifications marked as read"
}
```

Status codes: `200`, `401`, `404`, `500`.

### Team Management API

**Contributor: Daniah Aljufri**

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/teams` | Create a team |
| GET | `/api/teams` | Retrieve all teams |
| GET | `/api/teams/:id` | Retrieve a specific team |
| PUT | `/api/teams/:id` | Update a team |
| DELETE | `/api/teams/:id` | Delete a team |
| PATCH | `/api/teams/:id/members/:userId/role` | Update a member role |
| DELETE | `/api/teams/:id/members/:userId` | Remove a team member |

Example creation request:

```json
{
  "teamName": "UniLink Team",
  "projectTitle": "University Platform",
  "course": "SWE 363",
  "section": "01",
  "maxMembers": 5,
  "progress": 0
}
```

Successful response — `201 Created`, containing the created team, leader, and member information.

Team updates, deletion, role changes, and member removal are restricted to the team leader.

Status codes: `200`, `201`, `400`, `401`, `403`, `404`, `500`.

### Team Seeker Join Request API

**Contributor: Sara Almugbel**

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/join-requests` | Submit a join request |
| GET | `/api/join-requests/me` | Retrieve the authenticated user's join requests |

#### Submit a Join Request

Example request:

```json
{
  "teamId": "TEAM_OBJECT_ID",
  "role": "Frontend Developer",
  "motivation": "I want to contribute to this team using my React experience.",
  "experience": "I developed Team Seeker pages for UniLink.",
  "weeklyHours": 6,
  "agreement": true
}
```

Example response — `201 Created`:

```json
{
  "success": true,
  "data": {
    "team": "TEAM_OBJECT_ID",
    "applicant": "USER_OBJECT_ID",
    "role": "Frontend Developer",
    "status": "pending"
  }
}
```

#### Retrieve My Join Requests

Example response — `200 OK`:

```json
{
  "success": true,
  "data": [
    {
      "_id": "JOIN_REQUEST_OBJECT_ID",
      "team": {
        "_id": "TEAM_OBJECT_ID",
        "teamName": "Example Team",
        "projectTitle": "Example Project",
        "course": "SWE 363",
        "section": "01"
      },
      "role": "Frontend Developer",
      "weeklyHours": 6,
      "status": "pending"
    }
  ]
}
```

Duplicate applications are rejected with `409 Conflict`.

Status codes: `200`, `201`, `400`, `401`, `404`, `409`, `500`.

### Opportunity Publisher API

**Contributor: Sara Almulhim**

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/opportunities` | Create an opportunity or save a draft |
| GET | `/api/opportunities` | Retrieve and search published opportunities |
| GET | `/api/opportunities/mine` | Retrieve the user's own opportunities |
| GET | `/api/opportunities/:id` | Retrieve opportunity details |
| PUT | `/api/opportunities/:id` | Update an opportunity |
| PATCH | `/api/opportunities/:id/withdraw` | Withdraw a published opportunity |
| DELETE | `/api/opportunities/:id` | Delete an opportunity |

Example creation request:

```json
{
  "title": "Python Workshop",
  "description": "A programming workshop for KFUPM students.",
  "category": "Technology",
  "opportunityType": "Workshop",
  "status": "draft"
}
```

Successful response — `201 Created`, containing the saved opportunity.

Example search request:

```http
GET /api/opportunities?title=Python&opportunityType=Workshop
```

Supported search parameters are `title`, `keywords`, and `opportunityType`.

Required fields, URLs, dates, and ownership are validated. Incomplete opportunities can be saved as drafts, while withdrawn opportunities cannot be edited. Users can only update, withdraw, or delete their own opportunities.

Status codes: `200`, `201`, `400`, `401`, `403`, `404`, `500`.

### Health API

`GET /api/health`

Example response — `200 OK`:

```json
{
  "success": true,
  "message": "UniLink API is running"
}
```

### HTTP Status Codes

| Code | Description |
|---|---|
| 200 | Successful request |
| 201 | Resource created successfully |
| 400 | Invalid request or input |
| 401 | Missing or invalid authentication |
| 403 | Access forbidden |
| 404 | Resource not found |
| 409 | Resource conflict |
| 500 | Internal server error |

## Project Structure

```text
UniLink/
├── public/
├── src/
│   ├── api/
│   ├── assets/
│   ├── components/
│   │   └── common/
│   ├── layouts/
│   ├── pages/
│   │   ├── auth/
│   │   ├── opportunityPublisher/
│   │   ├── shared/
│   │   ├── teamLeader/
│   │   └── teamSeeker/
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   ├── app.js
│   ├── server.js
│   └── package.json
├── .gitignore
├── AI_USAGE.md
├── index.html
├── package.json
└── README.md
```

## Testing

Testing activities include:

- RESTful API testing using Postman.
- Request validation and error handling.
- JWT authentication and ownership checks.
- MongoDB data persistence.
- Frontend and backend integration.
- Login, token storage, and logout verification.
- Browser functionality and navigation testing.
- Production build verification.

To verify the frontend production build:

```bash
npm run build
```

## Team Members and Roles

- Amal Almahmud — Authentication, user management, notifications, shared pages, and reusable components.
- Daniah Aljufri — Team Leader functionality and team management APIs.
- Sara Almugbel — Team Seeker functionality and join request APIs.
- Sara Almulhim — Opportunity Publisher functionality, opportunity APIs, and final integration.

## Figma Reference

The frontend implementation was developed based on the UniLink Figma prototype.

[View the UniLink Figma prototype](https://www.figma.com/make/zHkBNT7qbisBhUq4T4j5DQ/UniLink-Prototype-Development?t=ycZocVSHWSlreaYb-20&fullscreen=1)

## Notes

- Backend-integrated pages retrieve and store data through protected REST APIs.
- Some prototype pages may still use sample data.
- Sensitive credentials must not be committed to GitHub.
- AI tool usage and contributions are documented in `AI_USAGE.md`.