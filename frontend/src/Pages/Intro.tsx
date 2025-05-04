import { Button } from "@/components/ui/button"
import "../Styles/Pages/intro.scss"
import Question from "../components/Question"
import { COMPANY_NAME } from "@/constant"
import Scroll_animation from "@/components/Scroll_animation"
import Admins from "../components/Admins"
import { useNavigate } from "react-router-dom"
import { useSelector } from "react-redux"
import { RootState } from "@/redux/store"
import Goals from "@/components/Goals"
import Comments from "@/components/Comments"
import {motion} from "framer-motion"

function Intro() {

  const navigate = useNavigate();
  const loginState = useSelector((state: RootState) => state.loginSlice);
  const registerState = useSelector((state: RootState) => state.registerSlice);

  return (
    <div className="intro">
        <div className="background">
          <img src="/master_card.jpeg" />
        </div>

        <div className="flex">
        <div className="introduction">
          {<motion.div initial={{opacity: 0, x: -100}}animate={{opacity: 1, x: 0}} exit={{opacity: 0, x: -100}} transition={{duration: 0.5}}>
          <div className="detail">
          <h2>Welcome to
          <br /> {COMPANY_NAME}</h2>
          
            <p>Your trusted platform for easy and secure electricity
            <br /> bill payments. pay your bills online anytime, anywhere,
            <br /> with just a few clicks. say goodbye to long queues and
            <br /> late payments experience hassle free transactions today</p>
            <Button onClick={() => {loginState.data.isSuccess || registerState.data.isSuccess ? navigate("/dash_board"): navigate("/auth/sign_in")}}>Get Pay</Button>
          </div>
          </motion.div>}
        </div>
        <div className="intro_image">
        {<motion.div initial={{opacity: 0, x: 100}}animate={{opacity: 1, x: 0}} exit={{opacity: 0, x: 100}} transition={{duration: 0.5}}>
          <div className="image">
            <img src="/intro.png" />
          </div>
        </motion.div>}
        </div>
        </div>

        <div className="under dark:bg-[#040D12]">
        <Scroll_animation />
        <Goals />
        <Admins />
        <Question />
        <Comments />
        </div>

    </div>
  )
}

export default Intro