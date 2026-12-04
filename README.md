# StudyPlanner – University Study Planner

## Project Description

StudyPlanner is a web application designed to help university students organize their academic responsibilities in one place. It allows students to manage academic tasks and subjects, track their progress, and keep their deadlines organized.

## Team Members

- **Daniel Vilchez** – [danielvilchez](https://github.com/danielvilchez)
- **Monday Ogedengbe** – [ogedz](https://github.com/ogedz)
- **Zachary Parker Newby** – [Zachary-P-Newby](https://github.com/Zachary-P-Newby)

## Main Features

- **Task Management:** Create, view, edit, and delete academic tasks.
- **Subject Management:** Create, view, edit, and delete academic subjects.
- **Deadline Tracking:** Set due dates for assignments and projects.
- **Progress Tracking:** Track tasks as pending or completed.
- **User Authentication:** Sign up and sign in using Clerk.
- **Protected User Data:** Users can only access and manage their own tasks and subjects.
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

The application is deployed using Vercel.

1. Import the GitHub repository into Vercel.
2. Configure the required environment variables in the Vercel project settings.
3. Connect the production deployment to the `main` branch.
4. Deploy the application.

**Live Application:** https://studyplanner-sepia-ten.vercel.app

## API Documentation

The application uses Next.js API routes to communicate with MongoDB. The API endpoints use Clerk authentication to identify the current user and restrict access to user-owned data.

### Tasks API

Base endpoint: `/api/tasks`

| Method | Description |
|---|---|
| GET | Retrieves the authenticated user's tasks from MongoDB. |
| POST | Creates a new task in MongoDB for the authenticated user. |

Task Editing and Deletion are preformed by Next.js server actions - `editTask` and `deleteTask` in `/lib/actions.ts`.

### Subjects API

Base endpoint: `/api/subjects`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/subjects` | Retrieves the authenticated user's subjects. |
| POST | `/api/subjects` | Creates a new subject for the authenticated user. |
| PUT | `/api/subjects/[id]` | Updates an existing subject owned by the authenticated user. |

Subject deletion is also available through the application's subject management functionality.

### Task Data

Tasks include the following fields:

- `title`: Task title.
- `description`: Task description.
- `dueDate`: Task deadline.
- `status`: Pending or Completed.
- `userId`: ID of the user who owns the task.

### Subject Data

Subjects include the following fields:

- `name`: Subject name.
- `description`: Subject description.
- `userId`: ID of the user who owns the subject.

## Known Issues and Opportunities

- The home page and overall user experience can be further improved.
- Additional automated testing of authentication, task management, subject management, and responsive layouts is recommended.

## Product Demo

StudyPlanner helps university students organize their academic responsibilities by providing a centralized place to manage tasks, subjects, and deadlines. Its intended users are students who need a simple way to keep track of their workload and monitor their academic progress.

Users can sign up or sign in, access their dashboard, create and manage tasks, and organize their academic subjects. The dashboard provides an overview of pending and completed tasks, as well as upcoming deadlines. This helps students stay organized and understand what they need to work on next.