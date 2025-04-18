import { Button } from "@/components/ui/button"
import "../Styles/Pages/intro.scss"
import Question from "../components/Question"
import { COMPANY_NAME } from "@/constant"
import Scroll_animation from "@/components/Scroll_animation"
import Admins from "../components/Admins"
import Contact from "../components/Contact"
import { useNavigate } from "react-router-dom"
import { useSelector } from "react-redux"
import { RootState } from "@/redux/store"
import { toast } from "sonner"
import Goals from "@/components/Goals"
import Comments from "@/components/Comments"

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
          <div className="detail">
          <h2>Welcome to
            <br /> {COMPANY_NAME}</h2>
            <p>Your trusted platform for easy and secure electricity
            <br /> bill payments. pay your bills online anytime, anywhere,
            <br /> with just a few clicks. say goodbye to long queues and
            <br /> late payments experience hassle free transactions today</p>
            <Button onClick={() => {loginState.data.isSuccess || registerState.data.isSuccess ? navigate("/dash-board"): toast.error("Please make sure that you have an account!")}}>Get Pay</Button>
          </div>
        </div>

        <div className="intro_image">
          <div className="image">
            <img src="/intro.png" />
          </div>
        </div>
        </div>

        <div className="under dark:bg-[#040D12]">
        <Scroll_animation />
        <Goals />
        <Admins />
        <Contact />
        <Question />
        <Comments />
        </div>

    </div>
  )
}

export default Intro