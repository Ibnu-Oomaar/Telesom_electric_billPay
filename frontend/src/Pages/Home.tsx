import Header from "@/components/Header"
import "../Styles/Pages/home.scss"
import { Outlet, useNavigate } from "react-router-dom"
import { useEffect } from "react"
import { useSelector } from "react-redux"
import { RootState } from "@/redux/store"
import Footer from "../components/Footer"
function Home() {

  const navigate = useNavigate();
  const loginState = useSelector((state: RootState) => state.loginSlice);
  const registerState = useSelector((state: RootState) => state.registerSlice);

  useEffect(() => {
    if(loginState.data.isSuccess || registerState.data.isSuccess) {
      navigate("/");
    }
  }, [loginState, registerState]);

  return (
    <div className="home">
        <Header />
        <div className="outlet">
        <Outlet />
        </div>
        <div className="bg-gray-50 dark:border-t dark:border-t-gray-50 dark:bg-[#040D12]">
        <Footer />
        </div>
    </div>
  )
}

export default Home