import { Link, useNavigate } from "react-router-dom";
import "../Styles/Components/Header.scss"
import { GoSearch } from "react-icons/go";


function Header() {

    const navigate = useNavigate();

  return (
    <div className="header">
        <header>
            <nav>
            <div className="logo">
                <img src="https://images.pexels.com/photos/31086389/pexels-photo-31086389/free-photo-of-basketball-soaring-in-clear-blue-sky.jpeg?auto=compress&cs=tinysrgb&w=600&lazy=load" />
            </div>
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
            <div className="btn">
                <button onClick={() => navigate("/auth/sign_in")} className="sign_in">Sign in</button>
                <button onClick={() => navigate("/auth/sign_up")}>Sign up</button>
            </div>
        </header>
    </div>
  )
}

export default Header