import { FaEye } from "react-icons/fa";
import "../Styles/Components/notifications.scss"
function Notifications() {
  return (
    <div className="notifications">
      <div className="messages">
        <div className="one_by_one bg-slate-200 dark:bg-slate-900">
          <div className="cover">
          <h2>Kusoo Dhowow Telesome Electric</h2>
          <p>Lorem ipsum dolor sit amet, consectetur
          <br /> adipisicing elit. Ea tempore ullam natus
          <br /> accusamus reprehenderit corrupti, pariatur
          <br /> veniam porro neque eos voluptates. Perferendis
          <br /> animi doloribus tempora cupiditate assumenda
          <br /> ea dolores incidunt.</p>
          </div>
          <div className="time text-gray-500">
            07:38
          </div>
        </div>
        <div className="one_by_one bg-slate-200 dark:bg-slate-900">
          <div className="cover">
          <h2>Kusoo Dhowow Telesome Electric</h2>
          <p>Lorem ipsum dolor sit amet, consectetur
          <br /> adipisicing elit. Ea tempore ullam natus
          <br /> accusamus reprehenderit corrupti, pariatur
          <br /> veniam porro neque eos voluptates. Perferendis
          <br /> animi doloribus tempora cupiditate assumenda
          <br /> ea dolores incidunt.</p>
          </div>
          <div className="time text-gray-500">
            08:26
          </div>
        </div>
        <div className="one_by_one bg-slate-200 dark:bg-slate-900">
          <div className="cover">
          <h2>Kusoo Dhowow Telesome Electric</h2>
          <p>Lorem ipsum dolor sit amet, consectetur
          <br /> adipisicing elit. Ea tempore ullam natus
          <br /> accusamus reprehenderit corrupti, pariatur
          <br /> veniam porro neque eos voluptates. Perferendis
          <br /> animi doloribus tempora cupiditate assumenda
          <br /> ea dolores incidunt.</p>
          </div>
          <div className="time text-gray-500">
            08:28
          </div>
        </div>
        <div className="one_by_one bg-slate-200 dark:bg-slate-900">
          <div className="cover">
          <h2>Kusoo Dhowow Telesome Electric</h2>
          <p>Lorem ipsum dolor sit amet, consectetur
          <br /> adipisicing elit. Ea tempore ullam natus
          <br /> accusamus reprehenderit corrupti, pariatur
          <br /> veniam porro neque eos voluptates. Perferendis
          <br /> animi doloribus tempora cupiditate assumenda
          <br /> ea dolores incidunt.</p>
          </div>
          <div className="time text-gray-500">
            08:32
          </div>
        </div>
        <div className="one_by_one bg-slate-200 dark:bg-slate-900">
          <div className="cover">
          <h2>Kusoo Dhowow Telesome Electric</h2>
          <p>Lorem ipsum dolor sit amet, consectetur
          <br /> adipisicing elit. Ea tempore ullam natus
          <br /> accusamus reprehenderit corrupti, pariatur
          <br /> veniam porro neque eos voluptates. Perferendis
          <br /> animi doloribus tempora cupiditate assumenda
          <br /> ea dolores incidunt.</p>
          </div>
          <div className="time text-gray-500">
            01:26
          </div>
        </div>
      </div>
      <div className="read_only">
        <FaEye className="text-[1.4rem] text-green-600" />Read only
      </div>
    </div>
  )
}

export default Notifications