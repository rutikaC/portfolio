import { useState } from "react";
import { NavLink } from "react-router";
import { IoMdClose } from "react-icons/io";
import { GiHamburgerMenu } from "react-icons/gi";

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="flex  justify-center">
      <div
        className="flex justify-between m-2 border border-purple-950
    shadow-3xl  rounded-3xl p-4 w-5xl "
      >
        <h1 className="flex font-extrabold text-purple-400">
             Rutika&lt;/&gt;
        </h1>

        <div className="hidden md:flex font-serif  ">
          <ul className="flex gap-4">
            <NavLink
              className={({ isActive }) =>
                isActive ? "text-purple-500" : "text-white"
              }
              to="/home"
            >
              Home
            </NavLink>
            <NavLink
              className={({ isActive }) =>
                isActive ? "text-purple-500" : "text-white"
              }
              to="/About"
            >
              About
            </NavLink>
            <NavLink
              className={({ isActive }) =>
                isActive ? "text-purple-500" : "text-white"
              }
              to="/skills"
            >
              Skills
            </NavLink>
            <NavLink
              className={({ isActive }) =>
                isActive ? "text-purple-500" : "text-white"
              }
              to="/projects"
            >
              Projects
            </NavLink>
            <NavLink
              className={({ isActive }) =>
                isActive ? "text-purple-500" : "text-white"
              }
              to="/contact"
            >
              Contact
            </NavLink>
          </ul>
        </div>


        {/* for mobile screen */}

        <div className="md:hidden ">

        <button className="flex items-center justify-center text-2xl"
        onClick={() => setIsOpen(!isOpen)}
        >
            {isOpen ? <IoMdClose /> : <GiHamburgerMenu />}
        </button>

              {isOpen && (
                 <div className="flex 
                  font-serif  ">
          <ul className="flex flex-col gap-4">
            <NavLink
              className={({ isActive }) =>
                isActive ? "text-purple-500" : "text-white"
              }
              to="/home"
            >
              Home
            </NavLink>
            <NavLink
              className={({ isActive }) =>
                isActive ? "text-purple-500" : "text-white"
              }
              to="/About"
            >
              About
            </NavLink>
            <NavLink
              className={({ isActive }) =>
                isActive ? "text-purple-500" : "text-white"
              }
              to="/skills"
            >
              Skills
            </NavLink>
            <NavLink
              className={({ isActive }) =>
                isActive ? "text-purple-500" : "text-white"
              }
              to="/projects"
            >
              Projects
            </NavLink>
            <NavLink
              className={({ isActive }) =>
                isActive ? "text-purple-500" : "text-white"
              }
              to="/contact"
            >
              Contact
            </NavLink>
          </ul>
        </div>
              )}
        </div>
      </div>
    </div>
  );
};

export default Header;
