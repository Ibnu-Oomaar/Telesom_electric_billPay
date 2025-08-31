import { COMPANY_NAME } from "@/constant";
import "../Styles/Components/footer.scss";

const Footer = () => {
  return (
    <footer className="footer bg-gray-950 dark:bg-gray-200">
      <div className="footer-container text-gray-300 dark:text-black">
        <div className="mid">
          <h2 className="cursor-pointer hover:text-white dark:hover:text-gray-700">Email: {COMPANY_NAME}@gmail.com</h2>
          <h2>&copy; {new Date().getFullYear()} {COMPANY_NAME}. All Rights Reserved.</h2>
        </div>
        <div className="mid">
          <h2 className="cursor-pointer hover:text-white dark:hover:text-gray-700">Privacy Policy</h2>
          <h2 className="cursor-pointer hover:text-white dark:hover:text-gray-700">Terms of Service</h2>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
