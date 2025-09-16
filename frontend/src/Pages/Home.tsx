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
  const googleState = useSelector((state: RootState) => state.googleSlice);

  useEffect(() => {
    if(loginState.data.isSuccess || registerState.data.isSuccess || googleState.data.isSuccess) {
      navigate("/");
    }
  }, [loginState, registerState, googleState]);

  return (
    <div className="home">
        <Header />
        <div className="outlet">
        <Outlet />
        </div>
        <Footer />
    </div>
  )
}

export default Home