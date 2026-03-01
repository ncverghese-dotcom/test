## Implementation Plan: Basic recruiting site with local-storage auth and role-specific recruiter/manager views

### Files to Modify
1. `README.md` - Update with run/setup instructions and basic project overview.
2. `package.json` (CREATE) - Add scripts and dependencies for a minimal web app.
3. `index.html` (CREATE) - App shell and root mount point.
4. `src/main.tsx` (CREATE) - React bootstrap.
5. `src/App.tsx` (CREATE) - Route layout and navigation.
6. `src/router.tsx` (CREATE) - Role-aware routing.
7. `src/auth/auth.ts` (CREATE) - LocalStorage auth helpers (login/logout/getUser).
8. `src/auth/AuthProvider.tsx` (CREATE) - Auth context + guards.
9. `src/pages/Login.tsx` (CREATE) - Login tab/page with role selection.
10. `src/pages/RecruiterDashboard.tsx` (CREATE) - Recruiter landing view.
11. `src/pages/HiringManagerDashboard.tsx` (CREATE) - Hiring manager landing view.
12. `src/components/NavBar.tsx` (CREATE) - Top navigation with role-aware links.
13. `src/styles.css` (CREATE) - Basic styling for a clean recruiting site.
14. `vite.config.ts` (CREATE) - Vite config for React + TS.

### Steps
1. **Scaffold the frontend app**
   - Add `package.json` with Vite + React + TypeScript.
   - Add scripts: `dev`, `build`, `preview`, `lint` (optional).
   - Create `index.html`, `vite.config.ts`, and `src/main.tsx`.

2. **Define the auth model (Local Storage Auth)**
   - In `src/auth/auth.ts`, implement:
     - `login(username, password, role)` -> stores a `user` object in `localStorage`.
     - `logout()` -> clears stored user.
     - `getUser()` -> reads stored user.
   - Keep it basic (no backend): for MVP, accept any non-empty username/password.
   - Persist the session so the user stays logged in after refresh (“keep it pressed”).

3. **Add AuthProvider and route guards**
   - Implement `AuthProvider` context to expose `user`, `login`, `logout`.
   - Add `RequireAuth` component to redirect unauthenticated users to `/login`.
   - Add `RequireRole(role)` guard to prevent cross-role access.

4. **Implement navigation + “Logging” tab (Login)**
   - Create `NavBar` with:
     - Links: Home (optional), Login/Logout, Recruiter Dashboard, Hiring Manager Dashboard.
     - Only show dashboard links when authenticated and matching role.
   - Create `Login` page with two tabs/sections:
     - “Recruiter Login”
     - “Hiring Manager Login”
   - On successful login, redirect to the correct dashboard.

5. **Build role-specific views (post-login)**
   - `RecruiterDashboard`:
     - Candidate intake form (name, email, role applied, notes) stored in `localStorage`.
     - Candidate list table filtered/sorted.
   - `HiringManagerDashboard`:
     - Read-only candidate list + ability to change status (e.g., Interested/Interview/Reject) stored in `localStorage`.
   - Shared storage keys (e.g., `candidates[]`) so both roles see the same data locally.

6. **Add basic recruiting-site pages (optional but aligned with “Basic Recruiting Site”)**
   - Public landing page describing the company/team.
   - Simple “Open Roles” page listing a few roles (static JSON).

7. **Polish + validation**
   - Form validation (required fields, email format).
   - Empty states (“No candidates yet”).
   - Add a footer and consistent spacing/typography.

8. **Documentation**
   - Update `README.md` with:
     - How to run: `npm install` + `npm run dev`.
     - Default behavior of local storage auth (not secure; MVP only).
     - How to clear state (logout + clear localStorage).

### UI Details (if applicable)
- **Login page**: two clearly labeled tabs/cards; each has username/password inputs + “Login” button.
- **NavBar**: sticky top; right side shows current user + role + Logout.
- **Dashboards**: two-column layout (form on left, list on right) on desktop; stacked on mobile.
- **Interaction**: after login, auto-redirect; on refresh, remain logged in via stored session.
