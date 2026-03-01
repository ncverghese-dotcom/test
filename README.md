# Recruiting Portal

A modern, role-based recruiting website built with React, TypeScript, and Vite. The platform allows recruiters to add and manage candidates, while hiring managers can review applications and update their status.

## Features

- **Role-Based Authentication**: Separate login flows for recruiters and hiring managers
- **Recruiter Dashboard**: Add new candidates with comprehensive information (name, email, role, notes)
- **Hiring Manager Dashboard**: Review candidates, filter by status, and update application status
- **Persistent Sessions**: Login state persists across page refreshes using localStorage ("keep it pressed")
- **Candidate Management**: Full CRUD operations for recruiters, status updates for hiring managers
- **Public Pages**: Home page and Open Roles listing
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory. You can preview the production build with:

```bash
npm run preview
```

## Authentication

This application uses localStorage-based authentication for demonstration purposes. **Note: This is not secure for production use.**

### How to Login

1. Navigate to the Login page
2. Choose either "Recruiter Login" or "Hiring Manager Login" tab
3. Enter any username and password (for MVP, any non-empty credentials work)
4. Click Login

### Session Persistence

- User sessions are stored in localStorage
- The session persists across page refreshes
- You stay logged in until you explicitly logout
- To clear session data, click the "Logout" button

### Clearing All Data

To clear all stored data (candidates, user sessions, etc.):

1. Open your browser's Developer Tools (F12)
2. Go to the Application tab
3. Navigate to Local Storage
4. Right-click and select "Clear"

Or run this in the browser console:
```javascript
localStorage.clear();
location.reload();
```

## User Roles

### Recruiter

- Can add new candidates with:
  - Full name
  - Email address
  - Role applied for
  - Additional notes
- Can view all candidates
- Can delete candidates
- Cannot change candidate status

### Hiring Manager

- Can view all candidates added by recruiters
- Can read candidate details and notes
- Can update candidate status:
  - Pending (default)
  - Interested
  - Interview
  - Rejected
- Can filter candidates by status
- Cannot add or delete candidates

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint (optional)

## Project Structure

```
src/
├── auth/
│   ├── auth.ts              # Authentication helpers (login, logout, getUser)
│   ├── AuthProvider.tsx     # Auth context and provider
│   └── RequireAuth.tsx      # Route guard components
├── components/
│   └── NavBar.tsx           # Navigation component
├── pages/
│   ├── Home.tsx             # Landing page
│   ├── Login.tsx            # Login page with role tabs
│   ├── Roles.tsx            # Open roles listing
│   ├── RecruiterDashboard.tsx    # Recruiter's main view
│   └── HiringManagerDashboard.tsx # Hiring manager's main view
├── App.tsx                  # Main app with routing
├── main.tsx                 # React entry point
├── styles.css               # Global styles
└── types.ts                 # TypeScript types and localStorage helpers
```

## Technologies Used

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **CSS** - Styling (no framework dependencies)

## Storage

All data is stored in the browser's localStorage:

- `recruiting_user` - Current logged-in user
- `recruiting_candidates` - List of all candidates

## Security Notice

⚠️ **Important**: This application uses localStorage for authentication and data storage. This is suitable for demonstration and prototyping only. Do not use this in production environments for the following reasons:

- No real password hashing
- No secure session management
- Data persists on client-side only
- No encryption for sensitive data
- Vulnerable to XSS attacks

For production use, implement:
- Server-side authentication (JWT, OAuth, etc.)
- Secure backend with database
- Proper session management
- Input validation and sanitization
- CSRF protection

## License

MIT License - feel free to use this project for learning and development purposes.

## Support

For issues or questions, please open an issue in the repository.