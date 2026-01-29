import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";
import { Link, NavLink } from "react-router";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState(false);

  return (
    <nav className="bg-white shadow-md fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div className="text-2xl font-bold text-blue-600">
            Inflection Institute
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 font-medium">
            <NavLink to="/" className="hover:text-blue-600">
              Home
            </NavLink>

            {/* Dropdown */}
            <div
              className="relative cursor-pointer"
              onMouseEnter={() => setDropdown(true)}
              onMouseLeave={() => setDropdown(false)}
            >
              <div className="flex items-center gap-1 hover:text-blue-600">
                Courses <ChevronDown size={16} />
              </div>

              <AnimatePresence>
                {dropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-8 left-0 bg-white shadow-lg rounded-lg w-48 p-2"
                  >
                    <NavLink
                      to={"#"}
                      className="block px-4 py-2 hover:bg-blue-50 rounded"
                    >
                      Web Development
                    </NavLink>
                    <NavLink
                      to={"#"}
                      className="block px-4 py-2 hover:bg-blue-50 rounded"
                    >
                      App Development
                    </NavLink>
                    <NavLink
                      to={"#"}
                      className="block px-4 py-2 hover:bg-blue-50 rounded"
                    >
                      Data Science
                    </NavLink>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <NavLink to={"/about"} className="hover:text-blue-600">
              About
            </NavLink>
            <NavLink to={"/contact_us"} className="hover:text-blue-600">
              Contact
            </NavLink>

            <Link
              to="/auth/signup"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
            >
              Enroll Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            className="md:hidden bg-white shadow-md overflow-hidden"
          >
            <div className="flex flex-col px-4 py-4 gap-4 font-medium">
              <NavLink to={"/"}>Home</NavLink>

              {/* Mobile Dropdown */}
              <details className="group">
                <summary className="flex justify-between items-center cursor-pointer">
                  Courses <ChevronDown size={16} />
                </summary>
                <div className="mt-2 pl-4 flex flex-col gap-2 text-sm">
                  <NavLink to={"#"}>Web Development</NavLink>
                  <NavLink to={"#"}>App Development</NavLink>
                  <NavLink to={"#"}>Data Science</NavLink>
                </div>
              </details>

              <NavLink to={"/about"}>About</NavLink>
              <NavLink to={"/contact_us"}>Contact</NavLink>

              <Link
                to="/auth/signup"
                className="bg-blue-600 text-white py-2 rounded-lg"
              >
                Enroll Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
