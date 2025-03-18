import { Button } from "@/components/ui/button"
import "../Styles/Pages/intro.scss"
import Question from "./Question"
import { COMPANY_NAME } from "@/constant"
import Scroll_animation from "@/components/Scroll_animation"
import Admins from "./Admins"

function Intro() {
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
            <Button>Get Pay</Button>
          </div>
        </div>

        <div className="intro_image">
          <div className="image">
            <img src="/intro.png" />
          </div>
        </div>
        </div>

        <Scroll_animation />
        <Admins />
        <Question />

    </div>
  )
}

export default Intro