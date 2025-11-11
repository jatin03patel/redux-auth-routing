# Redux Auth Routing Project (Task 4)

## Overview
This project demonstrates **Redux Authentication with Protected Routing** in a React application. Users can login, access protected pages, and logout. Navigation dynamically changes based on authentication state.  

---

## Features ✅

- **Redux Store for Authentication**  
  - Built using **Redux Toolkit** (`createSlice` + `configureStore`)  
  - Handles `login()`, `logout()`, and `isAuthenticated` state  

- **Protected Routes**  
  - `Dashboard` and `Profile` pages are protected  
  - Unauthenticated users are redirected to `/login`  

- **Navigation**  
  - Dynamic navbar items based on authentication state  
  - Logout button triggers `dispatch(logout)` and redirects to public page  

- **UI/UX**  
  - Modern **gradient background**  
  - **Glassmorphism cards**  
  - Styled buttons with **animations**  
  - Perfect alignment and readability  

---

## Pages

| Page       | Type       | Access           |
|-----------|-----------|-----------------|
| Home      | Public    | ✅ Everyone     |
| Login     | Public    | ✅ Everyone     |
| Dashboard | Protected | ✅ Auth users   |
| Profile   | Protected | ✅ Auth users   |

---


## Installation & Run

```bash
# Clone the repo
git clone https://github.com/yourusername/your-repo.git
cd your-repo

# Install dependencies
npm install

# Run the app
npm run dev
