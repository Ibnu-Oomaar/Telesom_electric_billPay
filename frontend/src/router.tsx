import {createBrowserRouter} from "react-router-dom"
import Home from "./Pages/Home"
import Login from "./Pages/auth/login";
import Register from "./Pages/auth/register";
import NotFound from "./Pages/Not_found";
import Intro from "./Pages/Intro";
import Dashboard from "./Pages/Dashboard";
import Notifications from "./Pages/Notifications";
import MyBills from "./Pages/MyBills";
import PayBill from "./Pages/Pay_bill";
import Learn from "./Pages/Learn";
import Forgot_password from "./Pages/Forgot_password";
import VerifyCode from "./Pages/Verify_code";
import ResetPassword from "./Pages/Reset_password";
import Dashboard_user_detail from "./Pages/Dashboard_user_detail";
import Contact from "./components/Contact";
import Services from "./Pages/Services";
import About from "./Pages/About";
import Zaad from "./Pages/Zaad";
import Transfer from "./Pages/transfer";
import Edahab from "./Pages/edahab";
import Credit from "./Pages/Credit";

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
                path: "/contact",
                element: <Contact />
            },
            {
                path: "/services",
                element: <Services />
            },
            {
                path: "/about_us",
                element: <About />
            }
        ]
    },
    {
        path: "/dash_board",
        element: <Dashboard />,
        children: [
            {
                index: true,
                element: <Dashboard_user_detail />
            },
            {
                path: "notifications",
                element: <Notifications />
            },
            {
                path: "pay_bill",
                element: <PayBill />
            },
            {
                path: "my_bills",
                element: <MyBills />
            },
            {
                path: "electric_power_protection",
                element: <Learn />
            },
            {
                path: "transfer",
                element: <Transfer />,
                children: [
                    {
                        index: true,
                        element: <Zaad />
                    },
                    {
                        path: "edahab",
                        element: <Edahab />
                    },
                    {
                        path: "credit",
                        element: <Credit />
                    }
                ]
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
            },
            {
                path: "forgot_password",
                element: <Forgot_password />
            },
            {
                path: "verify_code",
                element: <VerifyCode />
            },
            {
                path: "reset_password",
                element: <ResetPassword />
            }
        ]
    },
    {
        path: "*",
        element: <NotFound />
    }
]);

export default router