# JobTrack – Job Application Tracker

## 1. Project Description

JobTrack is a full-stack web application developed to help job seekers manage and track their job applications in one place.

It allows users to organize application details, monitor application statuses, and manage their profile through a simple and user-friendly dashboard.

## 2. Features and Functionality

- **Dashboard:** View an overview of job application activity.
- **Application Tracking:** Add and manage job applications.
- **Application Status:** Track application progress, such as Applied, Interview, Selected, or Rejected.
- **Edit and Delete:** Update or remove application records.
- **Profile Management:** Add and update personal and professional information.
- **Database Integration:** Store application and profile information using MongoDB.
- **User-Friendly Interface:** Clean and organized interface for easy navigation.

## 3. Technologies Used

**Frontend**
- React.js
- JavaScript
- HTML
- CSS
- Vite

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB Atlas

**Development Tools**
- Visual Studio Code
- Git and GitHub
- Postman (if used)

## 4. Application Architecture

JobTrack follows a MERN stack architecture.

```text
             JobTrack
                 |
       ---------------------
       |                   |
   Frontend             Backend
    React.js          Node.js
       |              Express.js
       |                   |
       -------- API --------
                 |
              MongoDB
             Database
```

- **Frontend:** React.js provides the user interface.
- **Backend:** Node.js and Express.js handle server-side operations and API requests.
- **Database:** MongoDB stores application and profile information.

## 5. Setup and Installation

### Prerequisites

Install the following before running the project:

- Node.js
- npm
- MongoDB Atlas account
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/ziya156shaikh-maker/JobTrack.git
```

### Step 2: Open the Project

```bash
cd JobTrack
```

### Step 3: Install Frontend Dependencies

```bash
cd client
npm install
```

### Step 4: Install Backend Dependencies

Open another terminal:

```bash
cd server
npm install
```

### Step 5: Configure Environment Variables

Create a `.env` file inside the `server` folder.

Add:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Replace the placeholder with your own MongoDB connection string. Do not upload your actual `.env` file or database credentials to GitHub.

## 6. Running the Application

### Start the Backend

```bash
cd server
npm start
```

If your project uses `node server.js` instead, run:

```bash
node server.js
```

### Start the Frontend

Open another terminal:

```bash
cd client
npm run dev
```

Open the local URL displayed in the terminal, usually:

```text
http://localhost:5173
```

## 7. Screenshots and Demonstration

Screenshots of the application can be added here to demonstrate:

- Dashboard
- Application Tracker
- Profile Management
- Application Status Overview

(Add actual project screenshots here.)

## 8. AI Development Experience

During the development of JobTrack, I used ChatGPT as a learning and development assistant to:

- Understand MERN stack concepts and project structure.
- Troubleshoot frontend and backend errors.
- Understand MongoDB database integration.
- Improve UI design and application layout.
- Learn how to implement and debug application functionality.

I also explored Code0 and attempted to configure its development environment, but could not complete its authentication. Therefore, I have not claimed completed Code0-assisted development tasks.

## 9. Learning Outcomes

Through this project, I gained practical experience in:

- Full-stack web application development.
- React component development.
- Building backend APIs using Node.js and Express.js.
- Connecting applications with MongoDB.
- Debugging and troubleshooting.
- Using Git and GitHub for version control.

## 10. Author

**Developed by:** Ziya Shaikh

**Project:** JobTrack – Job Application Tracker

**GitHub:** https://github.com/ziya156shaikh-maker/JobTrack
