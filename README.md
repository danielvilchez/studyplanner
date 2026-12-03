# StudyPlanner – University Study Planner

## Project Description

StudyPlanner is a web application designed to help university students organize their academic tasks, assignments, and deadlines in one place. Students can manage their activities, track their progress, and plan their study time more effectively.

## Team Members

- **Daniel Vilchez** – [danielvilchez](https://github.com/danielvilchez)
- **Monday Ogedengbe** – [ogedz](https://github.com/ogedz)
- **Zachary Parker Newby** – [Zachary-P-Newby](https://github.com/Zachary-P-Newby)

## Main Features

- **Task Management:** Create, view, edit, and delete academic tasks.
- **Deadline Tracking:** Set due dates for assignments and projects.
- **Progress Tracking:** Track tasks as pending or completed.
- **User Authentication:** Sign up and sign in using Clerk.
- **Dashboard:** View pending tasks, completed activities, and upcoming deadlines.
- **Task Details:** View individual task information and manage existing tasks.

## Technologies

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- MongoDB
- Mongoose
- Clerk Authentication
- ESLint
- Prettier

## Getting Started

### Prerequisites

- Node.js and npm
- A MongoDB database
- A Clerk application for authentication

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/danielvilchez/studyplanner.git
   ```

2. Navigate to the project directory:

   ```bash
   cd studyplanner
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Create a `.env.local` file in the root directory and configure the required environment variables:

   ```env
   MONGODB_URI=your_mongodb_connection_string
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
   CLERK_SECRET_KEY=your_clerk_secret_key
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open http://localhost:3000 in your browser.

### Available Commands

Run the following commands from the project directory:

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server. |
| `npm run build` | Builds the application for production. |
| `npm start` | Starts the production server. |
| `npm run lint` | Checks the code for linting issues. |

## Deployment

The application is designed to be deployed using Vercel.

1. Import the GitHub repository into Vercel.
2. Configure the required environment variables in the Vercel project settings.
3. Connect the production deployment to the `main` branch.
4. Deploy the application.

## API Documentation

### Tasks API

Base endpoint: `/api/tasks`

| Method | Description |
|---|---|
| GET | Retrieves the authenticated user's tasks from MongoDB. |
| POST | Creates a new task in MongoDB for the authenticated user. |

The API uses Clerk authentication to identify the current user. Tasks are associated with the authenticated user's ID.

### Task Data

Tasks include the following fields:

- `title`: Task title.
- `description`: Task description.
- `dueDate`: Task deadline.
- `status`: Pending or Completed.
- `userId`: ID of the user who owns the task.

## Known Issues and Opportunities

- The production deployment needs to be checked and synchronized with the latest changes in the `main` branch.
- The home page and user experience can be further improved.
- Additional testing of authentication, task management, and responsive layouts is recommended.

## Product Demo

StudyPlanner helps university students organize their academic responsibilities by providing a centralized place to manage assignments, descriptions, and deadlines. Its intended users are students who need a simple way to keep track of their workload and monitor their academic progress.

Users can sign in, access their dashboard, create tasks, view their task list, and manage individual tasks. The dashboard provides an overview of pending and completed tasks, as well as upcoming deadlines. This helps students stay organized and understand what they need to work on next.
