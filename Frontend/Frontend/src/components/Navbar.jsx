import { useState } from "react";
import logo from "../assets/logo.png";
import { useNavigate, NavLink } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import { AiOutlineMenu, AiOutlineClose } from "react-icons/ai";

const Navbar = () => {
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogoClick = () => {
    navigate("/");
  };

  return (
    <nav className="bg-white/80 backdrop-blur-sm sticky top-0 z-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div
              onClick={handleLogoClick}
              className="flex-shrink-0 flex items-center space-x-2 cursor-pointer"
            >
              <img src={logo} alt="AI Propel logo" className="w-6" />
              <span className="text-xl font-bold text-slate-800">AI Propel</span>
            </div>

            {/* Desktop menu */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-1">
                <HashLink
                  smooth
                  to="/#features"
                  className="text-slate-600 hover:bg-slate-100 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium"
                >
                  Features
                </HashLink>
                <HashLink
                  smooth
                  to="/#how-it-works"
                  className="text-slate-600 hover:bg-slate-100 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium"
                >
                  How It Works
                </HashLink>
                <HashLink
                  smooth
                  to="/#use-cases"
                  className="text-slate-600 hover:bg-slate-100 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium"
                >
                  Use Cases
                </HashLink>
              </div>
            </div>
          </div>

          {/* Desktop buttons */}
          <div className="hidden md:block">
            <NavLink
              to="/auth/signin"
              className="text-slate-600 hover:text-indigo-600 mr-4 font-medium"
            >
              Sign In
            </NavLink>
            <NavLink
              to="/auth/signup"
              className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-4 py-2 rounded-md text-sm font-medium hover:from-indigo-600 hover:to-purple-600"
            >
              Get Started
            </NavLink>
          </div>

          {/* Mobile hamburger */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="text-slate-700 focus:outline-none"
            >
              {mobileOpen ? <AiOutlineClose size={24} /> : <AiOutlineMenu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu (absolute overlay) */}
      {mobileOpen && (
        <div className="absolute top-16 left-0 w-full bg-white border-t border-slate-200 shadow-lg md:hidden z-50">
          <div className="px-4 py-3 space-y-3">
            <HashLink
              smooth
              to="/#features"
              onClick={() => setMobileOpen(false)}
              className="block text-slate-600 hover:text-indigo-600 font-medium"
            >
              Features
            </HashLink>
            <HashLink
              smooth
              to="/#how-it-works"
              onClick={() => setMobileOpen(false)}
              className="block text-slate-600 hover:text-indigo-600 font-medium"
            >
              How It Works
            </HashLink>
            <HashLink
              smooth
              to="/#use-cases"
              onClick={() => setMobileOpen(false)}
              className="block text-slate-600 hover:text-indigo-600 font-medium"
            >
              Use Cases
            </HashLink>

            <hr className="my-2" />

            <NavLink
              to="/auth/signin"
              onClick={() => setMobileOpen(false)}
              className="block text-slate-600 hover:text-indigo-600 font-medium"
            >
              Sign In
            </NavLink>
            <NavLink
              to="/auth/signup"
              onClick={() => setMobileOpen(false)}
              className="block bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-4 py-2 rounded-md text-sm font-medium hover:from-indigo-600 hover:to-purple-600"
            >
              Get Started
            </NavLink>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
