# UniLink


## About UniLink
UniLink is a platform designed to connect KFUPM students with university opportunities and suitable teammates. Students can explore and save opportunities, find or create teams, and track their applications and invitations in one organized place. It also enables team leaders to manage members and applications, while authorized publishers can share academic, research, and extracurricular opportunities with students.

### Phase 5: Back-End Implementation

Phase 5 adds a Node.js and Express.js backend connected to MongoDB. The application now supports authentication, users, notifications, teams, and Team Seeker join requests through protected REST APIs. Selected React pages communicate with the backend and display stored database records.

## Features

- User registration and login
- Forgot and reset password pages
- Student dashboard
- Notifications
- Student profile and settings
- Browse and save opportunities
- Find or create a team
- Manage team applications and members
- Publish university opportunities
- Responsive interface for different screen sizes

## Technologies Used

- React
- Vite
- JavaScript
- CSS
- React Router
- Lucide React
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token authentication
- bcrypt
Exact dependency versions are available in `package.json`.

## Installation

1. Clone the repository: 

```bash
git clone https://github.com/amal-almahmud/UniLink.git
```

2. Open the project directory:

```bash
cd UniLink
```

3. Install the dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL displayed in the terminal.


## Usage

1. Start the application using `npm run dev`.
2. Open the local URL displayed in the terminal.
3. Use a KFUPM university email to test the login and registration forms.
4. Navigate between the Team Seeker, Team Leader, and Opportunity Publisher areas from the dashboard.
5. Test forms, dropdown menus, buttons, validation messages, and navigation links.



## Project Structure

```text
UniLink/
├── public/
├── src/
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
├── .gitignore
├── AI_USAGE.md
├── eslint.config.js
├── index.html
├── package.json
└── README.md
```

## Back-End Setup

1. Install the frontend dependencies:

```bash
npm install
```

2. Install the backend dependencies:

```bash
npm --prefix server install
```

3. Create `server/.env` from `server/.env.example`.

```bash
cp server/.env.example server/.env
```

4. Set these environment variables in `server/.env`:

```dotenv
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:5173
```

Never commit `server/.env` or share its values publicly.

5. Start the backend:

```bash
npm --prefix server run dev
```

6. In another terminal, start the frontend:

```bash
npm run dev
```

The frontend runs at `http://localhost:5173`. The backend uses the port configured in `server/.env`.

## Team Management API

All team routes require the following header:

Authorization: Bearer <token>

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/teams` | Create a team |
| GET | `/api/teams` | Retrieve all teams |
| GET | `/api/teams/:id` | Retrieve a specific team |
| PUT | `/api/teams/:id` | Update a team |
| DELETE | `/api/teams/:id` | Delete a team |
| PATCH | `/api/teams/:id/members/:userId/role` | Update a member role |
| DELETE | `/api/teams/:id/members/:userId` | Remove a team member |

Team creation uses `teamName`, `projectTitle`, `course`, `section`, `maxMembers`, and `progress`.

Team updates, deletion, role changes, and member removal are restricted to the team leader. Protected routes return `401 Unauthorized` when no valid JWT is provided.

## Team Seeker Join Request API

All join-request routes require this header:

```http
Authorization: Bearer <token>
```

### Submit a Join Request

```http
POST /api/join-requests
```

Example request body:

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

Successful response:

```http
201 Created
```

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

Possible errors include:

- `400 Bad Request` for invalid or incomplete application data
- `401 Unauthorized` when authentication is missing or invalid
- `404 Not Found` when the team does not exist
- `409 Conflict` when the student already applied to the team
- `500 Internal Server Error` when the application cannot be processed

### Retrieve My Join Requests

```http
GET /api/join-requests/me
```

Successful response:

```http
200 OK
```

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
## Testing

The frontend was tested by:

- Running the Vite development server
- Opening and reviewing all available pages
- Testing navigation links and buttons
- Checking the browser console for errors
- Running the production build command


## Team Members and Roles

- Amal Almahmud — Authentication, shared pages, reusable components, routing, and integration
- Daniah Aljufri — Team Leader pages and interactions
- Sara Almugbel — Team Seeker pages and interactions
- Sara Almulhim — Opportunity Publisher pages and interactions


## Figma Reference

The frontend implementation was developed based on the UniLink Figma prototype.

- [View the UniLink Figma prototype](https://www.figma.com/make/zHkBNT7qbisBhUq4T4j5DQ/UniLink-Prototype-Development?t=ycZocVSHWSlreaYb-20&fullscreen=1)


## Notes

- This repository contains the Phase 4 frontend and Phase 5 backend implementation.
- Backend-integrated pages retrieve and store data through protected REST APIs.
- Additional prototype pages may still use sample data until their corresponding APIs are integrated.