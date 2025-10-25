import { NavLink, useNavigate } from "react-router-dom";
import { useContext, useState, useEffect } from "react";
import { MyContext } from "../../context/MyContext";
import logo from "../../assets/images/rise_logo.png";
import { GiHamburgerMenu } from "react-icons/gi";
import { RxCross2 } from "react-icons/rx";

const Navbar = () => {
  const { user, logout } = useContext(MyContext);
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const navLinkClass = ({ isActive }) =>
    isActive
      ? "text-yellow-300 font-bold transition-all"
      : "text-white hover:text-yellow-300 transition-all";

  // Close menu if resized above 768px
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <nav className="bg-[var(--teal)] sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <NavLink to="/" className="w-24">
          <img src={logo} alt="RISE logo" />
        </NavLink>

        {/* Hamburger Icon */}
        <div className="md:hidden">
          <button
            className="cursor-pointer"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? (
              <RxCross2 size={24} className="text-white" />
            ) : (
              <GiHamburgerMenu size={24} className="text-white" />
            )}
          </button>
        </div>

        {/* Menu Items */}
        <ul
          className={`${
            menuOpen ? "flex" : "hidden"
          } flex-col absolute top-16 left-0 w-full bg-[var(--teal)] md:relative md:flex md:flex-row md:gap-5 md:top-0 md:w-auto md:bg-transparent items-center font-medium text-md gap-4 transition-all duration-300 z-40`}
        >
          <li>
            <NavLink
              to="/"
              className={navLinkClass}
              onClick={() => setMenuOpen(false)}
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/about"
              className={navLinkClass}
              onClick={() => setMenuOpen(false)}
            >
              About
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/contact"
              className={navLinkClass}
              onClick={() => setMenuOpen(false)}
            >
              Contact
            </NavLink>
          </li>

          {!user && (
            <li className="relative group cursor-pointer text-white">
              <span className="hover:text-yellow-300 transition-all">
                Signup
              </span>
              <ul className="absolute left-0 top-6 hidden group-hover:block bg-white text-black rounded-lg shadow-lg w-36 py-2 z-50">
                <li>
                  <NavLink
                    to="/signup"
                    className="block px-4 py-2 hover:bg-gray-100 transition"
                    onClick={() => setMenuOpen(false)}
                  >
                    Signup
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/login"
                    className="block px-4 py-2 hover:bg-gray-100 transition"
                    onClick={() => setMenuOpen(false)}
                  >
                    Login
                  </NavLink>
                </li>
              </ul>
            </li>
          )}

          {user?.role === "user" && (
            <li>
              <NavLink
                to="/user-dashboard"
                className={navLinkClass}
                onClick={() => setMenuOpen(false)}
              >
                Dashboard
              </NavLink>
            </li>
          )}

          {user?.role === "admin" && (
            <li>
              <NavLink
                to="/admin-dashboard"
                className={navLinkClass}
                onClick={() => setMenuOpen(false)}
              >
                Admin Panel
              </NavLink>
            </li>
          )}

          {user && (
            <li
              onClick={() => {
                handleLogout();
                setMenuOpen(false);
              }}
              className="md:mb-0 mb-2 cursor-pointer text-white hover:text-yellow-300 transition-all"
            >
              Logout
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
