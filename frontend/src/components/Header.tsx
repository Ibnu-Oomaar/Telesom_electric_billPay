import { Link, useNavigate } from "react-router-dom";
import "../Styles/Components/header.scss"
import { Button } from "./ui/button";
import { Theme } from "./theme";
import { COMPANY_NAME } from "@/constant";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import About_user from "./About_user";
  

function Header() {

  const navigate = useNavigate();
  const loginState = useSelector((state: RootState) => state.loginSlice);
  const registerState = useSelector((state: RootState) => state.registerSlice);

  return (
    <div className="header">
        <header className="bg-white dark:bg-[#040D12]">
          <Link to="/">{COMPANY_NAME}</Link>
            <nav>
            <Link to="/" className="dark:before:bg-white before:bg-black">Home</Link>
            <a className="dark:before:bg-white before:bg-black" href="#contact">Contact</a>
            <a className="dark:before:bg-white before:bg-black" href="#FAQs">FAQs</a>
            <a className="dark:before:bg-white before:bg-black" href="#comments">Comments</a>
            <Link className="dark:before:bg-white before:bg-black" to="/about_us">About us</Link>
            </nav>

            <div className="user_details">
            {loginState.data.isSuccess || registerState.data.isSuccess ? <About_user />: <div className="btn">
              <Button onClick={() => navigate("/auth/sign_in")} className="sign_in" variant="ghost">Sign in</Button>
              <Button onClick={() => navigate("/auth/sign_up")} className="sign_up">Sign up</Button>
            </div>}
            <div className="theme">
            <Theme />
            </div>
            </div>
            
        </header>
    </div>
  )
}

export default Header