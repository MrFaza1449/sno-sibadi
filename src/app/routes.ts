import { createBrowserRouter } from "react-router";
import { Home } from "./pages/Home";
import { Events } from "./pages/Events";
import { Grants } from "./pages/Grants";
import { Knowledge } from "./pages/Knowledge";
import { News } from "./pages/News";
import { Contacts } from "./pages/Contacts";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";
import { StudentDashboard } from "./pages/StudentDashboard";
import { TeacherDashboard } from "./pages/TeacherDashboard";
import { SearchResults } from "./pages/SearchResults";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Home,
  },
  {
    path: "/events",
    Component: Events,
  },
  {
    path: "/grants",
    Component: Grants,
  },
  {
    path: "/knowledge",
    Component: Knowledge,
  },
  {
    path: "/news",
    Component: News,
  },
  {
    path: "/contacts",
    Component: Contacts,
  },
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/register",
    Component: Register,
  },
  {
    path: "/student-dashboard",
    Component: StudentDashboard,
  },
  {
    path: "/teacher-dashboard",
    Component: TeacherDashboard,
  },
  {
    path: "/search",
    Component: SearchResults,
  },
]);