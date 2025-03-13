import Header from "@/components/Header"
import "../Styles/Pages/Home.scss"
import { Outlet, useNavigate } from "react-router-dom"
import { useEffect } from "react"
import { useSelector } from "react-redux"
import { RootState } from "@/redux/store"
function Home() {

  const navigate = useNavigate();
  const loginState = useSelector((state: RootState) => state.loginSlice);

  useEffect(() => {
    if(loginState.data.isSuccess) {
      navigate("/");
    }else {
      navigate("/auth/sign_in");
    }
  }, [loginState]);

  return (
    <div>
        <Header />
        <Outlet />
    </div>
  )
}

export default Home