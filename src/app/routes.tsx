import { createBrowserRouter } from "react-router";
import { Landing } from "./pages/Landing";
import { Login } from "./pages/Login";

// Routes only needed if using router-based navigation
// Main navigation is handled by App.tsx state for this SPA
export const router = createBrowserRouter([
  { path: "/", Component: Landing },
  { path: "/login", Component: Login },
]);
