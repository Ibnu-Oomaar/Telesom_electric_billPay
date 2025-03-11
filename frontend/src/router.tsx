import {createBrowserRouter} from "react-router-dom"
import Home from "./Pages/Home"

const router = createBrowserRouter([
    {
        path: "/",
        element: <Home />,
        children: [
            {
                path: "/contact",
                element: <h2>Contact</h2>
            },
            {
                path: "/services",
                element: <h2>Services</h2>
            },
            {
                path: "/about_us",
                element: <h2>About_us</h2>
            }
        ]
    },
    {
        path: "*",
        element: <h2>Not Found!</h2>
    }
]);

export default router