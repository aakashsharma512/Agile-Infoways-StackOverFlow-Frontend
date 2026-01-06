Knowledge Sharing Platform - Frontend

This is the React frontend application for the Knowledge Sharing Platform.

SETUP INSTRUCTIONS

1. Install dependencies:
   Run npm install in this directory

2. Start the development server:
   Run npm start
   
   The application will open at http://localhost:3000

3. Build for production:
   Run npm run build to create an optimized production build

FEATURES

- User authentication with login and registration
- Dashboard showing all questions with search and sorting
- Question detail page with answers and comments
- Ask question page to create new questions
- User profile page showing reputation and contributions
- Vote system for questions and answers
- Comment system for questions and answers
- Tag filtering and search functionality

TECHNOLOGY STACK

- React 18 for UI components
- Redux Toolkit for state management
- React Router for navigation
- Axios for API calls

PROJECT STRUCTURE

src/
  components/ - Reusable UI components
  pages/ - Page components for different routes
  store/ - Redux store and slices
  utils/ - Utility functions and helpers
  styles/ - CSS files
  hooks/ - Custom React hooks

ROUTES

/ - Dashboard showing all questions
/login - Login page
/register - Registration page
/question/:id - Question detail page
/ask - Ask a new question page
/profile/:id - User profile page

NOTES

The frontend expects the backend server to be running on port 5000. The proxy is configured in package.json to forward API requests to the backend.

