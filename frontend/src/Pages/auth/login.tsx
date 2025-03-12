import { Button } from "@/components/ui/button"
import "../../Styles/Pages/auth/login.scss"
import { Link } from "react-router-dom"
import { IoLockClosed } from "react-icons/io5";
import { MdEmail } from "react-icons/md";

function Login() {
  return (
    <div className="login">
      <form className="frame">
        <div className="head">
          <h2>Sign in</h2>
        </div>
        <div className="center">
          <div className="input-box">
            <input type="email" placeholder="Email" />
            <div className="icon"><MdEmail /></div>
          </div>
          <div className="input-box">
            <input type="password" placeholder="Password" />
            <div className="icon"><IoLockClosed /></div>
          </div>
        </div>
        <Button>Sign in</Button>
        <div className="footer">
          <p>Don't have an account?</p>
          <Link to="/auth/sign_up">Sign up</Link>
        </div>
      </form>
    </div>
  )
}

export default Login