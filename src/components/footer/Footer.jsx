import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import logo from "../../assets/images/rise_logo.png";

const Footer = () => {
  return (
    <footer className="bg-[var(--teal)] text-[var(--text)] py-10">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Logo / Intro */}
          <div>
            <img src={logo} alt="Rise Logo" />
            <p className="text-sm text-gray-300">
              &copy; {new Date().getFullYear()} RISE. All rights reserved.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-[var(--text)] mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/" className="hover:text-white transition">
                  Home
                </a>
              </li>
              <li>
                <a href="/about" className="hover:text-white transition">
                  About
                </a>
              </li>
              <li>
                <a href="/contact" className="hover:text-white transition">
                  Contact
                </a>
              </li>
              <li>
                <a href="/privacy" className="hover:text-white transition">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="">
            <h4 className="text-lg font-semibold text-[var(--text)] mb-4">
              Contact Us
            </h4>
            <address className="not-italic text-gray-300 text-sm space-y-1">
              <p>123 Main Street</p>
              <p>City, State 12345</p>
              <p>Email: info@mywebsite.com</p>
              <p>Phone: (123) 456-7890</p>
            </address>
          </div>
        </div>

        {/* Social Links */}
        <div className="mt-10 pt-8 border-t border-gray-700 text-center">
          <p className="text-sm mb-4">Follow us on social media</p>
          <div className="flex justify-center space-x-6 text-xl">
            <a href="#" className="hover:text-white" aria-label="Facebook">
              <FaFacebookF />
            </a>
            <a href="#" className="hover:text-white" aria-label="Twitter">
              <FaTwitter />
            </a>
            <a href="#" className="hover:text-white" aria-label="Instagram">
              <FaInstagram />
            </a>
            <a href="#" className="hover:text-white" aria-label="LinkedIn">
              <FaLinkedinIn />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
