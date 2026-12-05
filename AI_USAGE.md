# AI Usage Declaration

## Phase 4 – Front-End

This file documents the use of AI tools during the development of the UniLink frontend. AI tools were used as assistants for explaining concepts, suggesting code, debugging, styling, and improving documentation. All team members reviewed, tested, and understood the code they committed.

### Sara Almugbel – Team Seeker

- **AI tool used:** ChatGPT
- **Purpose:** Coding assistance, React and CSS explanations, debugging, responsive design guidance, testing guidance, and Git/GitHub workflow support.
- **Files affected:**
  - `src/pages/teamSeeker/BrowseOpportunities.jsx`
  - `src/pages/teamSeeker/BrowseOpportunities.css`
  - `src/pages/teamSeeker/FindTeams.jsx`
  - `src/pages/teamSeeker/FindTeams.css`
  - `src/pages/teamSeeker/TeamDetails.jsx`
  - `src/pages/teamSeeker/TeamDetails.css`
  - `src/pages/teamSeeker/ApplyToTeam.jsx`
  - `src/pages/teamSeeker/ApplyToTeam.css`
  - `src/pages/teamSeeker/PublishTeamRequest.jsx`
  - `src/pages/teamSeeker/PublishTeamRequest.css`
  - `src/pages/teamSeeker/MyApplications.jsx`
  - `src/pages/teamSeeker/MyApplications.css`
  - `src/pages/teamSeeker/Invitations.jsx`
  - `src/pages/teamSeeker/Invitations.css`
  - `src/pages/teamSeeker/teamSeekerSidebarItems.js`
  - Team Seeker routes in `src/App.jsx`
- **Evidence IDs:** `C04` and `A03`
- **Verification:** The generated suggestions were reviewed, tested using the Vite development server, checked on desktop and mobile layouts, and verified using `npm run lint` and `npm run build`.

# Amal Almahmud

### AI Tools Used

- ChatGPT

### Purpose of Use

- Assisting with React component implementation
- Improving page styling and responsive sizing
- Debugging form validation and CSS conflicts
- Connecting pages using React Router
- Integrating Team Seeker and Team Leader routes
- Reviewing Git and GitHub workflow
- Improving project documentation

### Files Affected

- `src/App.jsx`
- `src/components/common/Button.jsx`
- `src/components/common/Button.css`
- `src/components/common/Select.jsx`
- `src/components/common/Select.css`
- `src/components/common/Sidebar.jsx`
- `src/pages/auth/Login.jsx`
- `src/pages/auth/Login.css`
- `src/pages/auth/Register.jsx`
- `src/pages/auth/Register.css`
- `src/pages/auth/ForgotPassword.jsx`
- `src/pages/auth/ForgotPassword.css`
- `src/pages/auth/ResetPassword.jsx`
- `src/pages/auth/ResetPassword.css`
- `src/pages/shared/Dashboard.jsx`
- `src/pages/shared/Dashboard.css`
- `src/pages/shared/Notifications.jsx`
- `src/pages/shared/Notifications.css`
- `src/pages/shared/Profile.jsx`
- `src/pages/shared/Profile.css`
- `src/pages/shared/Settings.jsx`
- `src/pages/shared/Settings.css`
- `README.md`

### Verification

I ran `npm run build`, and the project built successfully. I also tested the pages, links, form validation, and responsive layout in the browser.

### Evidence IDs

- `C01`
- `A01`


# Sara Almulhim

### AI Tools Used

- ChatGPT (GPT-6)

### Purpose of Use

- Assisting with React front-end implementation
- Creating and validating university opportunity forms
- Implementing publishing, draft saving, editing, and withdrawal
- Developing the Check Existing Opportunities search feature
- Improving page styling and responsive design
- Debugging navigation and React Router issues
- Reviewing Git and GitHub integration

### Files Affected

- `src/App.jsx`
- `src/components/common/Sidebar.jsx`
- `src/pages/opportunityPublisher/CreateUniversityOpportunity.jsx`
- `src/pages/opportunityPublisher/CreateUniversityOpportunity.css`
- `src/pages/opportunityPublisher/MyPublishedOpportunities.jsx`
- `src/pages/opportunityPublisher/MyPublishedOpportunities.css`
- `src/pages/opportunityPublisher/PublishedOpportunityDetails.jsx`
- `src/pages/opportunityPublisher/PublishedOpportunityDetails.css`
- `src/pages/opportunityPublisher/EditPublishedOpportunity.jsx`
- `src/pages/opportunityPublisher/opportunityStorage.js`
- `src/pages/opportunityPublisher/kfupmPrograms.js`
- `src/pages/opportunityPublisher/opportunityPublisherSidebarItems.js`

### Verification

I ran `npm run build`, and the project built successfully. I also tested creating, publishing, saving drafts, editing, withdrawing, searching for opportunities, form validation, navigation, and responsive layouts in the browser. My work was merged into `main` through PR #8 and PR #11.

### Evidence IDs

- `C02`
- `A02`

## Daniah Aljufri – Team Leader

### AI Tools Used

- ChatGPT

### Purpose of Use

- Assisting with React component implementation
- Debugging React Router and page navigation
- Improving CSS styling, spacing, sizing, and responsive layouts
- Fixing table layouts and action-button alignment
- Explaining Git, GitHub, Vite, and build workflow

### Files Affected

- `src/App.jsx`
- `src/pages/teamLeader/Applications.jsx`
- `src/pages/teamLeader/Applications.css`
- `src/pages/teamLeader/CreateTeamOpportunity.jsx`
- `src/pages/teamLeader/CreateTeamOpportunity.css`
- `src/pages/teamLeader/EditOpportunity.jsx`
- `src/pages/teamLeader/MyOpportunities.jsx`
- `src/pages/teamLeader/MyOpportunities.css`
- `src/pages/teamLeader/MyTeam.jsx`
- `src/pages/teamLeader/MyTeam.css`
- `src/pages/teamLeader/TeamUpdates.jsx`
- `src/pages/teamLeader/TeamUpdates.css`
- `src/pages/teamLeader/ApplicantProfile.jsx`
- `src/pages/teamLeader/ApplicantProfile.css`
- `src/pages/teamLeader/teamLeaderSidebarItems.js`

### Verification

I reviewed and tested the AI-assisted code, compared the pages with the Figma designs, tested the website using the Vite development server, and verified the project using `npm run build`.

### Evidence IDs

- `C04`
- `A04`

## Phase 5 – Back-End

# Amal Almahmud

### AI Tools Used

- ChatGPT

### Purpose of Use

- Planning the Express and MongoDB backend structure
- Explaining models, controllers, routes, and middleware
- Generating and refining backend code templates
- Troubleshooting implementation errors
- Preparing and reviewing API testing commands
- Reviewing Git and GitHub workflow

### Files Affected

- `server/server.js`
- `server/app.js`
- `server/config/db.js`
- `server/.env.example`
- `server/package.json`
- `server/package-lock.json`
- `.gitignore`
- `server/models/User.js`
- `server/controllers/authController.js`
- `server/routes/authRoutes.js`
- `server/middleware/authMiddleware.js`
- `server/controllers/userController.js`
- `server/routes/userRoutes.js`
- `server/models/Notification.js`
- `server/controllers/notificationController.js`
- `server/routes/notificationRoutes.js`

### Verification

I ran the server, confirmed the MongoDB connection, and tested registration, login, protected profile, and notification APIs using PowerShell requests.

### Usage Log

| ID | Tool (model) | Date | Purpose | Files affected | Modifications and verification |
| --- | --- | --- | --- | --- | --- |
| C01 | ChatGPT | 5 December 2026 | Backend planning, technical explanations, troubleshooting, and API testing guidance | Backend structure, authentication, user profile, and notifications | Adapted AI suggestions to UniLink and verified them by running the server and testing the APIs |
| A01 | ChatGPT | 5 December 2026 | Code generation, refinement, and debugging support | Server configuration, models, controllers, routes, and authentication middleware | Adapted AI-generated backend templates and verified them through MongoDB connection and API testing |

### Evidence IDs

- `C01`
- `A01`

# Sara Almulhim

### AI Tools Used

- ChatGPT (GPT-6.2)

### Purpose of Use

- Designing the MongoDB opportunity schema
- Implementing Opportunity Publisher REST APIs
- Implementing request validation, error handling, and ownership checks
- Connecting the React frontend to the backend APIs
- Testing and debugging using Postman and the browser
- Integrating team branches and resolving merge conflicts
- Standardizing JWT authentication and API configuration
- Fixing logout functionality and duplicate navigation keys
- Reviewing Git and GitHub workflow
- Updating project documentation

### Files Affected

- `server/models/Opportunity.js`
- `server/controllers/opportunityController.js`
- `server/routes/opportunityRoutes.js`
- `server/app.js`
- `src/pages/opportunityPublisher/CreateUniversityOpportunity.jsx`
- `src/pages/opportunityPublisher/EditPublishedOpportunity.jsx`
- `src/pages/opportunityPublisher/MyPublishedOpportunities.jsx`
- `src/pages/opportunityPublisher/MyPublishedOpportunities.css`
- `src/pages/opportunityPublisher/PublishedOpportunityDetails.jsx`
- `src/pages/opportunityPublisher/opportunityStorage.js`
- `src/components/common/Sidebar.jsx`
- `README.md`
- `AI_USAGE.md`

### Verification

I tested all seven Opportunity Publisher API endpoints using Postman and verified the frontend functionality, including searching, creating, saving drafts, publishing, editing, withdrawing, deleting, and form validation. I confirmed MongoDB data persistence and a successful production build for the Publisher implementation.

My Publisher implementation was merged into `main` through PR #19. I also integrated the team branches, resolved merge conflicts, verified JWT compatibility with the shared login, tested logout, and resolved the duplicate navigation key warning.

### Usage Log

| ID | Tool (model) | Date | Purpose | Files affected | Modifications and verification |
| --- | --- | --- | --- | --- | --- |
| C02 | ChatGPT (GPT-6.2) | 3–4 December 2026 | Backend development, frontend integration, debugging, testing, and final project integration | Opportunity Publisher, Registration, Profile, Notifications, shared components, and documentation | Adapted AI suggestions and verified functionality using Postman, browser testing, MongoDB, JWT authentication, and production build checks |
| A02 | ChatGPT (GPT-6.2) | 4 December 2026 | Documenting implementation and verification evidence | Opportunity Publisher and shared feature integration | Reviewed and organized implementation screenshots, API testing results, browser testing, Git commits, and pull request evidence |


### Evidence IDs

- `C02`
- `A02`

### Sara Almugbel – Team Seeker

### AI Tools Used

- ChatGPT (GPT-5.6)

### Purpose of Use

- Designing the MongoDB `JoinRequest` schema
- Implementing protected REST APIs for submitting and retrieving team applications
- Adding request validation, duplicate-application prevention, error handling, and HTTP status codes
- Connecting the React login and Team Seeker pages to the Express API
- Configuring local MongoDB for testing
- Testing authentication, team creation, application submission, duplicate requests, invalid IDs, missing teams, and application retrieval
- Fixing the ESLint configuration for browser and Node.js files

### Files Affected

- `eslint.config.js`
- `server/app.js`
- `server/middleware/authMiddleware.js`
- `server/models/JoinRequest.js`
- `server/controllers/joinRequestController.js`
- `server/routes/joinRequestRoutes.js`
- `src/api/client.js`
- `src/pages/auth/Login.jsx`
- `src/pages/teamSeeker/FindTeams.jsx`
- `src/pages/teamSeeker/TeamDetails.jsx`
- `src/pages/teamSeeker/ApplyToTeam.jsx`
- `src/pages/teamSeeker/MyApplications.jsx`

### Benefits and Challenges

AI assistance helped explain the existing team back-end structure, create the join-request flow, and test each API response. The main challenges were coordinating with the existing Team API, handling authentication tokens, avoiding duplicate applications, and resolving a local port conflict with macOS AirTunes.

### Responsible Use and Modifications

I reviewed the suggested code, added it to the existing UniLink structure, tested every endpoint, and verified the complete browser flow. I kept database credentials in the ignored local `.env` file and did not commit them to GitHub.

### Verification

- Confirmed an unauthenticated request returns `401 Unauthorized`.
- Confirmed an authenticated student can retrieve their applications with `200 OK`.
- Confirmed a student can submit an application with `201 Created`.
- Confirmed duplicate applications return `409 Conflict`.
- Confirmed an invalid team ID returns `400 Bad Request`.
- Confirmed a missing team returns `404 Not Found`.
- Tested Find Teams → Team Details → Apply to Join → My Applications in the browser.
- Ran `npm run lint` successfully.
- Ran `npm run build` successfully.
- Ran `git diff --check` successfully.

### Usage Log

| ID | Tool (model) | Date | Purpose | Files affected | Modifications and verification |
| --- | --- | --- | --- | --- | --- |
| C03 | ChatGPT (GPT-5.6) | 4 December 2026 | Implement and test the Team Seeker join-request flow | Files listed above | Reviewed and adapted the suggestions, tested API success and failure cases with cURL, tested the complete browser flow, and ran lint and production build checks |
| A03 | ChatGPT (GPT-5.6) | 4 December 2026 | Generate intermediate code suggestions for the model, controller, routes, API client, and React integration | Join-request and Team Seeker files listed above | Integrated the suggestions into the existing project structure and verified them through API and browser testing |

### Evidence IDs

- `C03`
- `A03`

### Daniah Aljufri – Team Leader

#### AI Tools Used

- ChatGPT

#### Purpose of Use

- Planning the Team MongoDB model and protected Team REST API.
- Generating and refining the Team controller and routes.
- Explaining Express, MongoDB, JWT authentication, and Git workflow.
- Troubleshooting route integration and backend testing.

#### Files Affected

- `server/models/Team.js`
- `server/controllers/teamController.js`
- `server/routes/teamRoutes.js`
- `server/app.js`

#### Responsible Use and Modifications

I reviewed and adapted the AI-assisted suggestions to match the UniLink project structure and the agreed Team model fields. I tested the code locally and verified that the backend routes were connected correctly.

#### Verification

- Ran `node --check` on the Team API files.
- Confirmed `GET /api/health` returns `200 OK`.
- Confirmed `GET /api/teams` returns `401 Unauthorized` without authentication.
- Confirmed the Team routes are mounted in `server/app.js`.
- Committed and pushed the Team API branch.
- Reviewed the related pull request changes.

#### Usage Log

| ID | Tool (model) | Date | Purpose | Files affected | Modifications and verification |
| --- | --- | --- | --- | --- | --- |
| C04 | ChatGPT | 4 December 2026 | Planning, explaining, and testing the Team API implementation | Team model, controller, routes, and app integration | Reviewed the suggestions, adapted them to UniLink, ran syntax checks, and tested the backend routes |
| A04 | ChatGPT | 4 December 2026 | Generating and refining intermediate code for the Team API | `server/models/Team.js`, `server/controllers/teamController.js`, `server/routes/teamRoutes.js`, `server/app.js` | Integrated and modified the suggestions, then verified the files with `node --check` and API tests |

#### Evidence IDs

- `C04`
- `A04`