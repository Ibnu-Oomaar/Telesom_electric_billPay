import { Link, useNavigate } from "react-router-dom";
import "../Styles/Components/header.scss"
import { Button } from "./ui/button";
import { COMPANY_NAME } from "@/constant";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import About_user from "./About_user";
import {motion} from "framer-motion"
  

function Header() {

  const navigate = useNavigate();
  const loginState = useSelector((state: RootState) => state.loginSlice);
  const registerState = useSelector((state: RootState) => state.registerSlice);

  const listVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: {opacity: 0, y: -20},
    visible: {opacity: 1, y: 0}
  }

  return (
    <div className="header">
        <header className="bg-white dark:bg-[#040D12]">
          <Link className="font-bold" to="/">{COMPANY_NAME}</Link>
          <nav>
          <motion.ul variants={listVariants} initial="hidden"animate="visible" style={{listStyle: "none", display: "flex", gap: "1.5rem"}}>
            {["Home", "Contact", "Services", "About us"].map((link, i) => {
              const path = link === "Home" ? "/": `/${link.toLowerCase().replace(/\s+/g, "_")}`
              return (
              <motion.li key={i} variants={itemVariants}>
                <Link className="before:bg-black dark:before:bg-white" to={path}>{link}</Link>
              </motion.li>
            )})}
          </motion.ul>
            </nav>

            <div className="user_details">
            {loginState.data.isSuccess || registerState.data.isSuccess ? <About_user />: <div className="btn">
              <Button onClick={() => navigate("/auth/sign_in")} className="sign_in" variant="ghost">Sign in</Button>
              <Button onClick={() => navigate("/auth/sign_up")} className="sign_up">Sign up</Button>
            </div>}
            </div>
            
        </header>
    </div>
  )
}

export default Header