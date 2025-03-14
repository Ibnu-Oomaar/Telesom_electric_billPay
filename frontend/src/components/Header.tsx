import { Link, useNavigate } from "react-router-dom";
import "../Styles/Components/Header.scss"
import { GoSearch } from "react-icons/go";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import { Button } from "./ui/button";
import { logout } from "@/redux/slice/auth/login.slice";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
  } from "@/components/ui/popover"
import { Theme } from "./theme";
  

function Header() {

    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();
    const loginState = useSelector((state: RootState) => state.loginSlice);
    const user = loginState.data?.user

  return (
    <div className="header">
        <header>
            <nav>
            <div className="search">
                <form>
                    <input type="search" placeholder="What are you looking for?" />
                    <button className="search_icon"><GoSearch /></button>
                </form>
            </div>
            <Link to="/">Home</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/services">Services</Link>
            <Link to="/about_us">About us</Link>
            </nav>
            <Theme />
            {loginState.data.isSuccess ? <Popover>
            <PopoverTrigger><div className="logo" style={{border: user?.profile ? "none": "1px solid #bbb"}}>
                {user?.profile ? <img src={user.profile} />: <h2 className="text-[1.5rem] font-bold">{user.first_name[0].toUpperCase()}</h2>}
            </div></PopoverTrigger>
                <PopoverContent>
                    <Button onClick={() => dispatch(logout())}>Logout</Button>
                    </PopoverContent>
            </Popover>: <div className="btn">
                <button onClick={() => navigate("/auth/sign_in")} className="sign_in">Sign in</button>
                <button onClick={() => navigate("/auth/sign_up")}>Sign up</button>
            </div>}
            
        </header>
    </div>
  )
}

export default Header