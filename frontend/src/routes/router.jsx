import { createBrowserRouter } from "react-router";
import HomeLayout from "../layouts/HomeLayout";
import Home from "../pages/Home/Home";
import About from "../pages/About/About";
import Contact from "../pages/Contact/Contact";
import DashboardLayout from "../layouts/DashboardLayout";
import Dashboard from "../pages/Dashboard/Dashboard";


const router = createBrowserRouter([
    {
        path: "/",
        Component: HomeLayout,
        errorElement: <div>404 Not Found</div>,
        children: [
            {
                index: true,
                path: "/",
                Component: Home
            },
            {
                path: "about",
                Component: About
            },
            {
                path: "contact",
                Component: Contact
            },
        ],
    },
    {
        path: "dashboard",
        Component: DashboardLayout,
        errorElement: <div>404 Not Found</div>,
        children: [
            {
                index: true,
                Component: Dashboard
            },
        ],
    },
]);

export default router;