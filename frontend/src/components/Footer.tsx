import { COMPANY_NAME } from "@/constant";
import "../Styles/Components/footer.scss";
import { FaFacebookF, FaTwitter, FaInstagram, FaGithub, FaYoutube } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="footer bg-rose-600">
      <div className="footer-container">
        
        <div className="footer-section about">
          <h2 className="text-[#f2c511] dark:text-[#ffd52e]">{COMPANY_NAME}</h2>
          <p>
            The fastest and most secure way to pay your electric bills. We ensure
            seamless transactions with 24/7 customer support.
          </p>
          <p className="email text-[#f2c511] dark:text-[#ffd52e]">support@{COMPANY_NAME}.com</p>
        </div>

        <div className="footer-section links">
          <h3 className="text-[#f2c511] dark:text-[#ffd52e]">Quick Links</h3>
          <ul>
            <Link to="/">Home</Link>
            <Link to="/about_us">About Us</Link>
            <Link to="/services">Services</Link>
            <Link to="/contact">Contact</Link>
            <a href="#FAQs">FAQs</a>
          </ul>
        </div>

        <div className="footer-section support">
          <h3 className="text-[#f2c511] dark:text-[#ffd52e]">Customer Support</h3>
          <ul>
            <a href="#">Help Center</a>
            <a href="#">Report an Issue</a>
            <a href="#">Payment Methods</a>
            <a href="#">Terms & Conditions</a>
            <a href="#">Privacy Policy</a>
          </ul>
        </div>

        <div className="footer-section newsletter">
          <h3 className="text-[#f2c511] dark:text-[#ffd52e]">Subscribe to our Newsletter</h3>
          <p>Get the latest updates and offers directly in your inbox.</p>
          <form>
            <input className="text-black dark:text-white" type="email" placeholder="Enter your email" required />
            <button type="submit">Subscribe</button>
          </form>
        </div>
      </div>

      <div className="footer-social">
        <a className="hover:text-blue-500" href="#"><FaFacebookF className="text-[1.5rem]" /></a>
        <a className="hover:text-cyan-500" href="#"><FaTwitter className="text-[1.5rem]" /></a>
        <a className="hover:text-red-500" href="#"><FaInstagram className="text-[1.5rem]" /></a>
        <Link to="https://github.com/1st-developer"><FaGithub className="text-[1.5rem]" /></Link>
        <a className="hover:text-red-500" href="#"><FaYoutube className="text-[1.5rem]" /></a>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} {COMPANY_NAME}. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
