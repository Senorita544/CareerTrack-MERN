\# CareerTrack – Job \& Internship Application Tracker



CareerTrack is a full-stack web application designed to help users organize, manage, and track their job and internship applications in one place.



\## Features



\- Add job and internship applications.

\- Edit existing applications.

\- Delete applications.

\- Search by company name or job role.

\- Filter applications by application status.

\- Dashboard displaying total applications, interviews, and offers.

\- Persistent data storage using MongoDB Atlas.



\## Technology Stack



\*\*Frontend:\*\* React.js, JavaScript, HTML5, CSS3



\*\*Backend:\*\* Node.js, Express.js



\*\*Database:\*\* MongoDB Atlas, Mongoose



\*\*Tools:\*\* Git, GitHub, VS Code, npm



\## Installation and Setup



\### 1. Clone the repository



```bash

git clone YOUR\_GITHUB\_REPOSITORY\_URL

cd CareerTrack1

```



\### 2. Install frontend dependencies



```bash

cd client

npm install

```



\### 3. Install backend dependencies



```bash

cd ../server

npm install

```



\### 4. Configure environment variables



Create a `.env` file inside the server folder:



```env

PORT=5000

MONGODB\_URI=your\_mongodb\_connection\_string

```



Replace the placeholder with your MongoDB Atlas connection string.



\### 5. Start the backend



```bash

cd server

npm start

```



\### 6. Start the frontend



Open another terminal:



```bash

cd client

npm run dev

```



Open the local URL provided by Vite.



\## Testing



Run inside the client folder:



```bash

npm run lint

npm run build

```



\## Future Enhancements



\- User authentication.

\- Interview scheduling and reminders.

\- Application analytics.

\- Cloud deployment.



\## Author



\*\*Senorita Jacob\*\*



MCA Student | Aspiring Software Developer



GitHub: \[Senorita544](https://github.com/Senorita544)

