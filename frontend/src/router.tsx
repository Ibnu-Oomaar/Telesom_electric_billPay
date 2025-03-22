import {createBrowserRouter} from "react-router-dom"
import Home from "./Pages/Home"
import Login from "./Pages/auth/login";
import Register from "./Pages/auth/register";
import NotFound from "./Pages/not_found";
import Intro from "./Pages/Intro";
import Dashboard from "./Pages/Dashboard";

const router = createBrowserRouter([
    {
        path: "/",
        element: <Home />,
        children: [
            {
                index: true,
                element: <Intro />
            },
            {
                path: "/services",
                element: <h2>Services</h2>
            },
            {
                path: "/about_us",
                element: <h2>About_us</h2>
            },
            {
                path: "/dash-board",
                element: <Dashboard />
            }
        ]
    },
    {
        path: "/auth",
        children: [
            {
                path: "sign_in",
                element: <Login />
            },
            {
                path: "sign_up",
                element: <Register />
            }
        ]
    },
    {
        path: "*",
        element: <NotFound />
    }
]);

export default router