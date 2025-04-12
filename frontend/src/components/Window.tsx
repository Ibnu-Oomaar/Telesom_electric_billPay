import "../Styles/Components/window.scss"
import { IoIosSend } from "react-icons/io";
import { MdChat } from "react-icons/md";
import { Button } from "./ui/button"

function Window() {
  return (
    <div className="window bg-[#fefefe] dark:bg-black">
        <div className="options">
         <div className="word_flex cursor-pointer hover:bg-[#f4f4f4] hover:dark:bg-slate-900">
         <div className="component bg-[#f1f1fd] dark:bg-slate-800">
            <Button><MdChat /></Button>
          </div>
          <div className="last_message">
          <div className="title">
          <h2>Notifications</h2>
          <p className="text-gray-400"><small>01 jan</small></p>
          </div>
          <p><small>Soo booqo xarunta kuugu dhow...</small></p>
          </div>
         </div>
          <div className="word_flex cursor-pointer hover:bg-[#f4f4f4] hover:dark:bg-slate-900">
          <div className="component bg-[#f1f1fd] dark:bg-slate-800">
            <Button><IoIosSend /></Button>
          </div>
          <h2>Pay Bill</h2>
          </div>
        </div>
    </div>
  )
}

export default Window