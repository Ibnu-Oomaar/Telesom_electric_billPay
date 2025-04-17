import "../Styles/Components/window.scss"
import { MdOutlineShoppingCart } from "react-icons/md";
import { IoPerson } from "react-icons/io5";
import { MdNotificationsActive } from "react-icons/md";
import { Button } from "./ui/button";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import About_user from "./about_user";

function Window() {

  const navigate = useNavigate();
  const get_all_awakening_state = useSelector((state: RootState) => state.get_all_awakening_slice);
  const loginState = useSelector((state: RootState) => state.loginSlice);
  const messages = get_all_awakening_state.data?.content;
  const lastMessageFull = messages?.[messages.length - 1]?.message || "No notifications";
  const firstLineOfLastMessage = lastMessageFull.split(/[.\n]/)[0];
  const shortLine = firstLineOfLastMessage.length > 30 ? firstLineOfLastMessage.slice(0,30) + "...": null;


  return (
    <div className="window bg-[#fefefe] dark:bg-black">
      <div className="position">
      <div className="about_user">
        <div className="profile">
        <About_user />
        </div>
        <div className="name">
          <h2>{loginState.data?.user?.first_name} {loginState.data?.user?.last_name}</h2>
          <h2 className="font-bold"><small>Customer</small></h2>
        </div>
      </div>
        <div className="options">
         <div onClick={() => navigate("/dash-board/notifications")} className="word_flex cursor-pointer hover:bg-[#f4f4f4] hover:dark:bg-slate-900">
         <div className="component bg-[#f1f1fd] dark:bg-slate-800">
            <Button><MdNotificationsActive /></Button>
          </div>
          <div className="last_message">
          <div className="title">
          <h2>Notifications</h2>
          <p className="text-gray-400"><small>01 jan</small></p>
          </div>
          <p><small>{shortLine}...</small></p>
          </div>
         </div>
          <div onClick={() => navigate("/dash-board/pay_bill")} className="word_flex cursor-pointer hover:bg-[#f4f4f4] hover:dark:bg-slate-900">
          <div className="component bg-[#f1f1fd] dark:bg-slate-800">
            <Button><MdOutlineShoppingCart /></Button>
          </div>
          <h2>Pay Bill</h2>
          </div>
          <div onClick={() => navigate("/dash-board/my_bills")} className="word_flex cursor-pointer hover:bg-[#f4f4f4] hover:dark:bg-slate-900">
          <div className="component bg-[#f1f1fd] dark:bg-slate-800">
            <Button><IoPerson /></Button>
          </div>
          <h2>My Bills</h2>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Window