# CareerTrack – Job & Internship Application Tracker

## Project Overview

CareerTrack is a full-stack MERN web application designed to help users organize, manage, and track their job and internship applications in one place.

## Features

- Add job and internship applications.
- View applications on the dashboard.
- Edit existing applications.
- Delete applications.
- Search by company name or job role.
- Filter applications by application status.
- Dashboard displaying total applications, interviews, and offers.
- Persistent data storage using MongoDB Atlas.

## Technology Stack

- **Frontend:** React.js, JavaScript, HTML5, CSS3
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas, Mongoose
- **Tools:** Git, GitHub, VS Code, npm

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_ACTUAL_GITHUB_REPOSITORY_URL
cd CareerTrack1
```

### 2. Install Frontend Dependencies

```bash
cd client
npm install
```

### 3. Install Backend Dependencies

```bash
cd ../server
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the `server` folder.

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Replace the placeholder with your MongoDB Atlas connection string. Do not upload actual credentials to GitHub.

### 5. Start the Backend

From the `server` directory:

```bash
npm start
```

### 6. Start the Frontend

Open another terminal from the project root:

```bash
cd client
npm run dev
```

Open the local URL provided by Vite.

## Application Testing

The following core operations have been manually tested:

- Adding a job application.
- Viewing applications on the dashboard.
- Editing an existing application.
- Deleting an application.
- Refreshing the application and checking data persistence.

Additional test results and build verification will be documented after execution.

## Project Architecture

CareerTrack follows the MERN architecture:

- React.js provides the frontend interface.
- Node.js and Express.js handle backend operations.
- MongoDB Atlas stores application data.

## AI-Assisted Development – Code0

Document the actual Code0 activities performed during development, including:

- Development task.
- How Code0 assisted.
- Independent verification.
- Outcome.

## Screenshots

Add screenshots of the dashboard and application management interface.

## Deployment

**Live Demo:** Add the deployment URL if available.

If the project is not deployed, state that it currently runs locally.

## Future Enhancements

- User authentication.
- Interview scheduling and reminders.
- Application analytics.
- Cloud deployment.

## Author

**Senorita Jacob**

MCA Student | Aspiring Software Developer

GitHub: https://github.com/Senorita544
