// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import "./navbar.css";

// const Navbar = ({ onLoginClick }) => {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <nav className="navbar">
//       <div className="logo">SI</div>

//       {/* Nav Links */}
//       <ul className={`nav-links ${isOpen ? "open" : ""}`}>
//         <li><Link to="/">HOME</Link></li>
//         <li><Link to="/Services">SERVICES</Link></li>
//         <li><Link to="/blog">BLOG</Link></li>
//         <li><Link to="/career">CAREER</Link></li>
//       </ul>

//       {/* Right section - login/contact */}
//       <div className="right-section">
//         <div className="login">
//           <span className="icon">👤</span>
//           <button id="login" onClick={onLoginClick}>Login</button>
//           <Link to="/contact" className="btn">Contact</Link>
//         </div>

//         {/* Hamburger Icon (far right) */}
//         <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
//           <span></span>
//           <span></span>
//           <span></span>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;


import React, { useState } from "react";
import { NavLink } from "react-router-dom"; // use NavLink instead of Link
import "./navbar.css";

const Navbar = ({ onLoginClick }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="logo">SI</div>

      {/* Nav Links */}
      <ul className={`nav-links ${isOpen ? "open" : ""}`}>
        <li>
          <NavLink 
            to="/" 
            className={({ isActive }) => isActive ? "active" : ""}
          >
            HOME
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/Services" 
            className={({ isActive }) => isActive ? "active" : ""}
          >
            SERVICES
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/blog" 
            className={({ isActive }) => isActive ? "active" : ""}
          >
            BLOG
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/career" 
            className={({ isActive }) => isActive ? "active" : ""}
          >
            CAREER
          </NavLink>
        </li>
      </ul>

      {/* Right section - login/contact */}
      <div className="right-section">
        <div className="login">
          <span className="icon">👤</span>
          <button id="login" onClick={onLoginClick}>Login</button>
          <NavLink to="/contact" className="btn">Contact</NavLink>
        </div>

        {/* Hamburger Icon */}
        <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
