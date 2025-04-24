import "../Styles/Components/window.scss"
import { MdOutlineShoppingCart } from "react-icons/md";
import { IoPerson } from "react-icons/io5";
import { MdNotificationsActive } from "react-icons/md";
import { Button } from "./ui/button";
import { useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import About_user from "./About_user";
import relativeTime from "dayjs/plugin/relativeTime"
import dayjs from "dayjs";
import { MdElectricBolt } from "react-icons/md";
import { MdOutlineAttachMoney } from "react-icons/md";

dayjs.extend(relativeTime);

function Window() {

  const navigate = useNavigate();
  const get_all_awakening_state = useSelector((state: RootState) => state.get_all_awakening_slice);
  const alertLastMessage = localStorage.getItem("lastMessage");
  const loginState = useSelector((state: RootState) => state.loginSlice);
  const registerState = useSelector((state: RootState) => state.registerSlice);
  const localImg = localStorage.getItem("profileImg");
  const messages = get_all_awakening_state.data?.content;
  const lastMessageFull = messages?.[messages.length - 1]?.message || "No notifications";
  const firstLineOfLastMessage = lastMessageFull.split(/[.\n]/)[0];
  const shortLine = firstLineOfLastMessage.length > 30 ? firstLineOfLastMessage.slice(0,30) + "...": null;
  const lastDate = messages?.[messages.length -1]?.created_At;

  const location = useLocation();
  const currentPath = location.pathname;


  return (
    <div className="window bg-[#fefefe] dark:bg-black">
      <div className="position">
      <div className="about_user">
        <div className="cover bg-[#fefefe] dark:bg-black">
        <div className="profile" style={{border: localImg ? "none": loginState.data?.user?.profile ? "none": registerState.data?.user?.profile ? "none": "1px solid #bbb"}}>
        <About_user />
        </div>
        </div>
        <div className="name">
          <div>{loginState.data?.user?.first_name && loginState.data?.user ? <h2>{loginState.data.user.first_name} {loginState.data.user.last_name}</h2>: registerState.data?.user?.first_name && registerState.data?.user?.first_name ? <h2>{registerState.data.user.first_name} {registerState.data.user.last_name}</h2>: null}</div>
          <h2 className="font-bold"><small>{loginState.data?.user?.role === "ADMIN" ? "Member": "Customer"}</small></h2>
        </div>
      </div>

      <Button className="rounded-full" onClick={() => navigate("/dash_board")}>Dhash board</Button>

        <div className="options">
         <div onClick={() => {navigate("/dash_board/notifications"), localStorage.removeItem("lastMessage")}} className={`word_flex cursor-pointer hover:bg-[#f4f4f4] hover:dark:bg-slate-900 ${currentPath === "/dash_board/notifications" ? "active": ""}`}>
         <div className="component bg-[#f1f1fd] dark:bg-slate-800">
          {alertLastMessage ? <div className="new"><small></small></div>: null}
            <Button><MdNotificationsActive /></Button>
          </div>
          <div className="last_message">
          <div className="title">
          <h2>Notifications</h2>
          <p className="text-gray-400"><small>{dayjs(lastDate).fromNow(true)}</small></p>
          </div>
          <p><small>{shortLine}</small></p>
          </div>
         </div>
          <div onClick={() => navigate("/dash_board/pay_bill")} className={`word_flex cursor-pointer hover:bg-[#f4f4f4] hover:dark:bg-slate-900 ${currentPath === "/dash_board/pay_bill" ? "active": ""}`}>
          <div className="component bg-[#f1f1fd] dark:bg-slate-800">
            <Button><MdOutlineShoppingCart /></Button>
          </div>
          <h2>Pay Bill</h2>
          </div>
          <div onClick={() => navigate("/dash_board/my_bills")} className={`word_flex cursor-pointer hover:bg-[#f4f4f4] hover:dark:bg-slate-900 ${currentPath === "/dash_board/my_bills" ? "active": ""}`}>
          <div className="component bg-[#f1f1fd] dark:bg-slate-800">
            <Button><IoPerson /></Button>
          </div>
          <h2>My Bills</h2>
          </div>
          
          <div onClick={() => navigate("/dash_board/send_money")} className={`word_flex cursor-pointer hover:bg-[#f4f4f4] hover:dark:bg-slate-900 ${currentPath === "/dash_board/send_money" ? "active": ""}`}>
          <div className="component bg-[#f1f1fd] dark:bg-slate-800">
            <Button><MdOutlineAttachMoney className="text-green-400" /></Button>
          </div>
          <h2>Send money</h2>
          </div>
          
          <div onClick={() => navigate("/dash_board/electric_power_protection")} className={`word_flex cursor-pointer hover:bg-[#f4f4f4] hover:dark:bg-slate-900 ${currentPath === "/dash_board/electric_power_protection" ? "active": ""}`}>
          <div className="component bg-[#f1f1fd] dark:bg-slate-800">
            <Button><MdElectricBolt className="text-yellow-300 dark:text-yellow-600" /></Button>
          </div>
          <h2>Learn more</h2>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Window