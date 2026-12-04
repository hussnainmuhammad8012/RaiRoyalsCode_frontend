# RaiRoyals Management Portal

**React-based administration dashboard for managing Gravity POS clients, licenses, feedback and software releases.**

The RaiRoyals Management Portal is the web interface for the client-management services that support the Gravity POS desktop application. It gives an administrator a central place to monitor client activity, manage license access, review feedback and publish application updates.

This repository contains the React frontend. The API and database models are maintained separately in [RaiRoyalsCode_Backend](https://github.com/hussnainmuhammad8012/RaiRoyalsCode_Backend).

## What the portal does

### Administrator access
- Administrator login screen
- JWT bearer-token authentication for API requests
- Protected management experience with logout

### Dashboard
- Client and license overview
- Trial and blocked-client statistics
- Operational summary data retrieved from the backend

### Client management
- Browse and search registered clients
- Create client records
- View license and trial information
- Block or restore remote client access
- Review client details and update history

### Feedback management
- Review feedback submitted by POS clients
- Inspect feedback details and uploaded attachments
- Update processing status

### Software updates
- Browse published software releases
- Publish Windows or Android update records
- Add version details and release notes
- Mark critical releases
- Target selected clients or make updates available generally
- Remove release records

## Application architecture

    React Management Portal
            |
            | Axios + Bearer JWT
            v
    RaiRoyals Express API
            |
            +---- Admin authentication
            +---- Client and license administration
            +---- Feedback management
            +---- Software release management
            |
            v
    MongoDB

The portal is separate from the POS desktop application. The POS client communicates with the backend's license-verification endpoint, while this portal communicates with protected administration endpoints.

## Technology stack

- React 18
- Vite 5
- React Router 6
- Axios for API requests
- Framer Motion for interface animation
- Lucide React for icons
- JavaScript (ES modules)

## Repository structure

    src/
      components/
        ClientModal.jsx
        Navbar.jsx
        Sidebar.jsx
        SoftwareUpdateModal.jsx
      pages/
        Login.jsx
        Dashboard.jsx
        Clients.jsx
        Feedback.jsx
        SoftwareUpdates.jsx
      api.js
      App.jsx
      index.css
      main.jsx
    index.html
    vite.config.js

## Local development

### Requirements
- Node.js
- npm
- A running RaiRoyals backend API

### Install dependencies

    npm install

### Configure the API address

The API base URL is currently defined in src/api.js. The committed configuration points to the deployed RaiRoyals backend. For local development, change that URL to your local API address (typically http://localhost:5000/api).

### Start the development server

    npm run dev

Vite prints the local development URL in the terminal, typically http://localhost:5173.

### Production build

    npm run build
    npm run preview

### Lint

    npm run lint

The repository does not currently define an automated test script. A successful Vite build or lint run should not be described as a complete end-to-end test.

## Related repositories

- [Gravity POS](https://github.com/hussnainmuhammad8012/POS) - Desktop application whose client licenses and software updates are managed through this system.
- [RaiRoyals Management API](https://github.com/hussnainmuhammad8012/RaiRoyalsCode_Backend) - Express and MongoDB backend.

## Implementation notes

- The API client currently uses a configured backend URL in source code.
- The application stores the administrator JWT in browser local storage and attaches it to API requests.
- Route rendering is gated by the presence of the stored token. Backend authorization remains the authority for protected operations.
- The backend currently has development-oriented security defaults that must be hardened before production use.

## Project

Developed by **Hussnain Muhammad** as the management interface for the Gravity POS client ecosystem.

**Proprietary project.** Repository visibility does not grant permission to reuse, redistribute or commercially deploy the software.
