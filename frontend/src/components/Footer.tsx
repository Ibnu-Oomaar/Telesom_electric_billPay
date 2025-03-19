import { COMPANY_NAME } from "@/constant";
import "../Styles/Components/footer.scss";
import { FaFacebookF, FaTwitter, FaInstagram, FaGithub, FaYoutube } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        <div className="footer-section about">
          <h2>{COMPANY_NAME}</h2>
          <p>
            The fastest and most secure way to pay your electric bills. We ensure
            seamless transactions with 24/7 customer support.
          </p>
          <p className="email">support@{COMPANY_NAME}.com</p>
        </div>

        <div className="footer-section links">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about_us">About Us</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><a href="#FAQs">FAQs</a></li>
          </ul>
        </div>

        <div className="footer-section support">
          <h3>Customer Support</h3>
          <ul>
            <li><a href="#">Help Center</a></li>
            <li><a href="#">Report an Issue</a></li>
            <li><a href="#">Payment Methods</a></li>
            <li><a href="#">Terms & Conditions</a></li>
            <li><a href="#">Privacy Policy</a></li>
          </ul>
        </div>

        <div className="footer-section newsletter">
          <h3>Subscribe to our Newsletter</h3>
          <p>Get the latest updates and offers directly in your inbox.</p>
          <form>
            <input className="text-black dark:text-white" type="email" placeholder="Enter your email" required />
            <button type="submit">Subscribe</button>
          </form>
        </div>
      </div>

      <div className="footer-social">
        <a href="#"><FaFacebookF className="text-[1.5rem]" /></a>
        <a href="#"><FaTwitter className="text-[1.5rem]" /></a>
        <a href="#"><FaInstagram className="text-[1.5rem]" /></a>
        <Link to="https://github.com/1st-developer"><FaGithub className="text-[1.5rem]" /></Link>
        <a href="#"><FaYoutube className="text-[1.5rem]" /></a>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} {COMPANY_NAME}. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
