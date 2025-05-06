import { MdOutlineLocationOn, MdOutlineMailOutline } from "react-icons/md";
import "../Styles/Pages/settings.scss"
import { FiPhone } from "react-icons/fi";
import { FaCity } from "react-icons/fa6";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";

function Settings() {

  const loginState = useSelector((state: RootState) => state.loginSlice);
  const registerState = useSelector((state: RootState) => state.registerSlice);
  const localImg = localStorage.getItem("profileImg");

  return (
    <div className="settings">
      <div className="page_a">
        <div className="container">
          <div className="user">
            <div className="profile" style={{border: localImg ? "none": loginState.data?.user?.profile ? "none": registerState.data?.user?.profile ? "none": "1px solid #bbb"}}>
              {localImg ? <img src={localImg} />: loginState.data?.user?.profile ? <img src={loginState.data.user.profile} />: registerState.data?.user?.profile ? <img src={registerState.data.user.profile} />: <div>{loginState.data?.user?.first_name ? <h2 className="w-[50px] h-[50px] flex justify-center items-center text-[5rem] font-bold border-none">{loginState.data?.user.first_name[0].toUpperCase()}</h2>: registerState.data?.user?.first_name ? <h2 className="w-[50px] h-[50px] flex justify-center items-center text-[5rem] font-bold border-none">{registerState.data?.user.first_name[0].toUpperCase()}</h2>: null}</div>}
            </div>
            <div className="name">
              <h2>
              {loginState.data?.user?.first_name && loginState.data?.user?.last_name ? <h2>{loginState.data.user.first_name} {loginState.data.user.last_name}</h2>: registerState.data?.user?.first_name && registerState.data?.user?.last_name ? <h2>{registerState.data.user.first_name} {registerState.data.user.last_name}</h2>: null}
              </h2>
              <h2 className="text-gray-400">#ERD246534</h2>
            </div>
          </div>
          <div className="part">
            <h1>About</h1>
            <div className="section">
            <div className="name">
            <h2 className="text-gray-500 select-none"><FiPhone className="text-[1.2rem]" />Phone:</h2>
            <h2>{loginState.data?.user?.phone_number ? loginState.data.user.phone_number: registerState.data?.user?.phone_number}</h2>
            </div>
              <div className="name">
              <h2 className="text-gray-500 select-none"><MdOutlineMailOutline className="text-[1.2rem]" />Email: </h2>
              <h2 className="email">{loginState.data?.user?.email ? loginState.data.user.email: registerState.data?.user?.email}</h2>
              </div>
            </div>
          </div>
          <div className="part">
            <h1>Address</h1>
            <div className="section">
              <div className="name">
              <h2 className="text-gray-500 select-none"><MdOutlineLocationOn className="text-[1.2rem]" />Country:</h2>
              <h2>somaliland</h2>
              </div>
              <div className="name">
              <h2 className="text-gray-500 select-none"><FaCity className="text-[1.2rem]" />State:</h2>
              <h2>{loginState.data?.user?.state ? loginState.data.user.state: registerState.data?.user?.state}</h2>
              </div>
              <h2></h2>
            </div>
          </div>
        </div>
      </div>
      <div className="page_b"></div>
    </div>
  )
}

export default Settings