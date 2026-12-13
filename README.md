# CareerTrack – Job & Internship Application Tracker

CareerTrack is a full-stack web application designed to help users organize, manage, and track their job and internship applications in one place.

## Features

- Add job and internship applications.
- Edit existing applications.
- Delete applications.
- Search by company name or job role.
- Filter applications by application status.
- Dashboard displaying total applications, interviews, and offers.
- Persistent data storage using MongoDB Atlas.

## Technology Stack

**Frontend:** React.js, JavaScript, HTML5, CSS3

**Backend:** Node.js, Express.js

**Database:** MongoDB Atlas, Mongoose

**Tools:** Git, GitHub, VS Code, npm

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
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

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Replace the placeholder with your MongoDB Atlas connection string.

### 5. Start the Backend

```bash
cd server
npm start
```

### 6. Start the Frontend

Open another terminal:

```bash
cd client
npm run dev
```

Open the local URL provided by Vite.

## Testing

Run the following commands inside the `client` folder:

```bash
npm run lint
npm run build
```

## Future Enhancements

- User authentication.
- Interview scheduling and reminders.
- Application analytics.
- Cloud deployment.

## Author

**Senorita Jacob**

MCA Student | Aspiring Software Developer

GitHub: [Senorita544](https://github.com/Senorita544)