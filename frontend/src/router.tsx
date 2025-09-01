import { createBrowserRouter } from "react-router-dom"

import Home from "./Pages/Home"
import Login from "./Pages/auth/login";
import Register from "./Pages/auth/register";
import NotFound from "./Pages/Not_found";
import Intro from "./Pages/Intro";
import Dashboard from "./Pages/Dashboard";
import Awakening from "./Pages/Awakening";
import MyBills from "./Pages/MyBills";
import PayBill from "./Pages/PayBill";
import Learn from "./Pages/Learn";
import Forgot_password from "./Pages/Forgot_password";
import VerifyCode from "./Pages/Verify_code";
import ResetPassword from "./Pages/Reset_password";
import Dashboard_user_detail from "./Pages/Admin&User_dash_board";
import Contact from "./components/Contact";
import Services from "./Pages/Services";
import About from "./Pages/About";
import Zaad from "./Pages/Zaad";
import Transfer from "./Pages/Transfer";
import Edahab from "./Pages/Edahab";
import Settings from "./Pages/Settings";
import Pay_bill_by_zaad from "./Pages/Pay_bill_by_zaad";
import Pay_bill_by_edahab from "./Pages/Pay_bill_by_edahab";
import Pay_bill_by_credit from "./Pages/Pay_bill_by_credit";
import Manage_add_new_house from "./Pages/admin/Manage_add_new_house";
import Manage_list_users from "./Pages/admin/Manage_list_users";
import Manage_list_houses from "./Pages/admin/Manage_list_house";
import Manage_list_bills from "./Pages/admin/Manage_list_bills";
import Manage_add_new_bill from "./Pages/admin/Manage_add_bill";
import Manage_pay_by_cash from "./Pages/admin/Manage_pay_by_cash";
import Manage_comments from "./Pages/admin/Manage_comments";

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
            },
            {
                path: "/settings",
                element: <Settings />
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
                element: <Awakening />
            },
            {
                path: "manage_users",
                element: <Manage_list_users />
            },
            {
                path: "manage_houses",
                element: <Manage_list_houses />,
            },
            {
                path: "manage_houses/:id",
                element: <Manage_list_houses />,
            },
            {
                path: "add_new_house",
                element: <Manage_add_new_house />
            },
            {
                path: "manage_bills",
                element: <Manage_list_bills />,
            },
            {
                path: "manage_bills/:id",
                element: <Manage_list_bills />,
            },
            {
                path: "add_new_bill",
                element: <Manage_add_new_bill />
            },
            {
                path: "add_new_bill/:id",
                element: <Manage_add_new_bill />
            },
            {
                path: "pay_bill_by_cash/:id",
                element: <Manage_pay_by_cash />
            },
            {
                path: "pay_bill",
                element: <PayBill />,
                children: [
                    {
                        index: true,
                        element: <Pay_bill_by_credit />
                    },
                    {
                        path: "by_zaad",
                        element: <Pay_bill_by_zaad />
                    },
                    {
                        path: "by_edahab",
                        element: <Pay_bill_by_edahab />
                    }
                ]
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
                    }
                ]
            },
            {
                path: "manage_comments",
                element: <Manage_comments />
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