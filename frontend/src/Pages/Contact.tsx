import { Input } from "@/components/ui/input"
import "../Styles/Pages/contact.scss"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { IoLocationOutline } from "react-icons/io5";
import { MdOutlineEmail } from "react-icons/md";
import { Link } from "react-router-dom";
import { IoCallOutline } from "react-icons/io5";
import { FaFacebookF, FaGithub, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

function Contact() {
  return (
    <div className="contact_page">
        <div className="contact">
            <div className="tell">
            <div className="your_question">
            <h2>Get In Touch</h2>
            <p>Feel free to drop us a message below!</p>
            <form>
            <div className="input_box">
                <div className="input">
                <Input type="text" placeholder="Your name" required />
                <Input type="email" placeholder="Your email" required />
                </div>
                <Textarea className="h-[100px] bg-[#f4f4f4]" placeholder="Type your message here" required />
                <Button type="submit">SEND</Button>
            </div>
            </form>
            </div>
            </div>
        <div className="us">
            <div className="center">
            <h2>Contact Us</h2>
            <div className="location">
                <IoLocationOutline className="text-[3rem]" />
                <div className="where">
                <h2>Country: Somaliland,</h2>
                <h2>State: Marodijeh</h2>
                <h2>City: Hergaisa,</h2>
                <h2>Street: Waaheen Suuq.</h2>
                </div>
            </div>
            <div className="email">
            <MdOutlineEmail className="text-[3rem]" />
            <Link to="https://privateacount6661st@gmail.com">privateacount6661st@gmail.com</Link>
            </div>
            <div className="call">
                <IoCallOutline className="text-[3rem]" />
                <h2>0637287178</h2>
            </div>
            <div className="footer_social">
                <a href="#"><FaFacebookF className="text-[2rem]" /></a>
                <a href="#"><FaTwitter className="text-[2rem]" /></a>
                <a href="#"><FaInstagram className="text-[2rem]" /></a>
                <Link to="https://github.com/1st-developer"><FaGithub className="text-[2rem]" /></Link>
                <a href="#"><FaYoutube className="text-[2rem]" /></a>
            </div>
            </div>
        </div>
        </div>
    </div>
  )
}

export default Contact