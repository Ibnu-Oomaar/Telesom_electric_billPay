import "../Styles/Components/window.scss"
import { MdOutlineShoppingCart } from "react-icons/md";
import { IoPerson } from "react-icons/io5";
import { MdNotificationsActive } from "react-icons/md";
import { MdSpaceDashboard } from "react-icons/md";
import { Button } from "./ui/button";
import { useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import About_user from "./About_user";
import relativeTime from "dayjs/plugin/relativeTime"
import dayjs from "dayjs";
import { MdElectricBolt } from "react-icons/md";
import { MdOutlineAttachMoney } from "react-icons/md";
import {motion} from "framer-motion"
import { TiTick } from "react-icons/ti";
import { JSX } from "react";
import { FaComments, FaHome, FaHouseUser } from "react-icons/fa";
import { HiShoppingCart } from "react-icons/hi";

dayjs.extend(relativeTime);

function Window() {

  const navigate = useNavigate();
  const get_all_awakening_state = useSelector((state: RootState) => state.get_all_awakening_slice);
  const alertLastMessage = localStorage.getItem("lastMessage");
  const loginState = useSelector((state: RootState) => state.loginSlice);
  const registerState = useSelector((state: RootState) => state.registerSlice);
  const messages = get_all_awakening_state.data?.content;
  const lastMessageFull = messages?.[messages.length - 1]?.message || "No notifications";
  const firstLineOfLastMessage = lastMessageFull.split(/[.\n]/)[0];
  const shortLine = firstLineOfLastMessage.length > 28 ? firstLineOfLastMessage.slice(0, 28) + "...": null;
  const lastDate = messages?.[messages.length - 1]?.created_At;

  const location = useLocation();
  const currentPath = location.pathname;

  const listVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: {opacity: 0, x: -20},
    visible: {opacity: 1, x: 0}
  }

  interface Option {
  path: string;
  icon: JSX.Element;
  title: string;
  subtitle?: string | null;
  hasAlert?: boolean;
  showDate?: boolean;
  matchPath?: (path: string) => boolean;
};

  const userOptions: Option[]  = [
    {
      path: "/dash_board",
      icon: <MdSpaceDashboard />,
      title: "Dash board"
    },
    {
      path: "/dash_board/notifications",
      icon: <MdNotificationsActive />,
      title: "Notifications",
      subtitle: shortLine,
      hasAlert: !!alertLastMessage,
      showDate: true,
    },
    {
      path: "/dash_board/pay_bill",
      icon: <MdOutlineShoppingCart />,
      title: "Pay Bill",
      matchPath: (path: string) => path.startsWith("/dash_board/pay_bill")
    },
    {
      path: "/dash_board/my_bills",
      icon: <IoPerson />,
      title: "My Bills",
    },
    {
      path: "/dash_board/transfer",
      icon: <MdOutlineAttachMoney />,
      title: "Send money",
      matchPath: (path: string) => path.startsWith("/dash_board/transfer"),
    },
    {
      path: "/dash_board/electric_power_protection",
      icon: <MdElectricBolt />,
      title: "Learn more",
    },
  ];

  const adminOptions: Option[] = [
  {
    path: "/dash_board",
    icon: <MdSpaceDashboard />,
    title: "Dashboard",
  },
  {
    path: "/dash_board/notifications",
    icon: <MdNotificationsActive />,
    title: "Notifications",
    subtitle: shortLine,
    hasAlert: !!alertLastMessage,
    showDate: true,
  },
  {
    path: "/dash_board/manage_houses",
    icon: <FaHouseUser />,
    title: "Manage Houses",
  },
  {
    path: "/dash_board/manage_bills",
    icon: <HiShoppingCart />,
    title: "Manage Bills",
  },
  {
    path: "/dash_board/manage_users",
    icon: <IoPerson />,
    title: "Manage Users",
  },
  {
    path: "/dash_board/manage_comments",
    icon: <FaComments />,
    title: "Manage Comments",
  }
];

const options = loginState.data?.user?.role === "ADMIN" || registerState.data?.user?.role === "ADMIN" ? adminOptions : userOptions;


  return (
    <div className="window bg-gray-100 dark:bg-black">
      <div className="position">
      <div className="about_user before:bg-[#bbb] dark:before:bg-gray-600">
        <div className="cover bg-gray-100 dark:bg-black">
        <div className="profile">
        <About_user />
        </div>
        </div>
        <div className="name">
          <div className="flex gap-2">{loginState.data?.user?.first_name && loginState.data?.user ? <h2>{loginState.data.user.first_name} {loginState.data.user.last_name}</h2>: registerState.data?.user?.first_name && registerState.data?.user?.first_name ? <h2>{registerState.data.user.first_name} {registerState.data.user.last_name}</h2>: null} {loginState.data?.user?.role === "ADMIN" || registerState.data?.user?.role === "ADMIN" ? <div className="role w-4 h-4 bg-[#4fd0ed] rounded-full text-white"><TiTick /></div>: null}</div>
          <h2 className="font-bold"><small>{loginState.data?.user?.role === "ADMIN" ? "Member": "Customer"}</small></h2>
        </div>
      </div>

      <Button className="rounded-full" onClick={() => navigate("/")}><FaHome /></Button>

      <motion.div variants={listVariants} initial="hidden" animate="visible" className="options">
        {options.map((opt, idx) => {
          const isActive = opt.matchPath ? opt.matchPath(currentPath) : currentPath === opt.path;
          return (
            <motion.div
              key={idx}
              variants={itemVariants}
              onClick={() => {
                navigate(opt.path);
                if (opt.path === "/dash_board/notifications") {
                  localStorage.removeItem("lastMessage");
                }}}
              className={`word_flex before:bg-white dark:before:bg-slate-700 cursor-pointer ${isActive ? "active" : ""}`}>
        <div className="component bg-white dark:bg-slate-800">
          {opt.hasAlert ? <div className="new"></div>: null}
          <Button>{opt.icon}</Button>
        </div>

        <div className="last_message">
          <div className="title">
            <h2>{opt.title}</h2> 
            {opt.showDate && (
              <p className="text-gray-400 select-none">
                <small>{dayjs(lastDate).format("MM")}</small>
              </p>
            )}
          </div>
          {opt.subtitle && <p><small>{opt.subtitle}</small></p>}
        </div>
      </motion.div>
    );
  })}
</motion.div>
      </div>
    </div>
  )
}

export default Window