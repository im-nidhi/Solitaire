// import React from "react";
// import { Link } from "react-router-dom";
// import "./navbar.css";

// const Navbar = ({ onLoginClick }) => {
//   return (
//     <nav className="navbar">
    
//       <div className="logo">SI</div>

    
//       <ul className="nav-links">
//           <li><Link to="/">HOME</Link></li>
//           <li><Link to="/Services">SERVICES</Link></li>
//           <li><Link to="/blog">BLOG</Link></li>
//           <li><Link to="/career">CAREER</Link></li>
//           {/* <li><Link to="/contact">Contact</Link></li> */}

//       </ul>

      
//       <div className="login">
//         <span className="icon">👤</span>
//         {/* <button onClick={openModal('mcaModal')}>Login</button> */}.
//           <button id="login" onClick={onLoginClick}>Login</button>
//         {/* <li onclick="" >Login </li> */}
//         <Link to="/contact" className="btn">Contact</Link>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

// __________________________________________________________________________
// import React from "react";
// import { NavLink } from "react-router-dom";
// import { useState } from "react";
// import "./navbar.css";

// const Navbar = () => {

//   const [isLoginOpen, setLoginOpen] = useState(false);

//   return (
//     <nav className="navbar">
//       <div className="logo">SI</div>

//       <ul className="nav-links">
//         <li>
//           <NavLink to="/" end className={({ isActive }) => (isActive ? "active" : "")}>
//             HOME
//           </NavLink>
//         </li>
//         <li>
//           <NavLink to="/Services" className={({ isActive }) => (isActive ? "active" : "")}>
//             SERVICES
//           </NavLink>
//         </li>
//         <li>
//           <NavLink to="/blog" className={({ isActive }) => (isActive ? "active" : "")}>
//             BLOG
//           </NavLink>
//         </li>
//         <li>
//           <NavLink to="/career" className={({ isActive }) => (isActive ? "active" : "")}>
//             CAREER
//           </NavLink>
//         </li>
//       </ul>

//       <div className="login">
//         <span className="icon">👤</span>
//         <li>
//           {/* <NavLink to="/login" className={({ isActive }) => (isActive ? "active" : "")}>
//             Login
//           </NavLink> */}
//           <li><button onClick={() => setLoginOpen(true)} className="login-link">Login</button></li>
//         </li>
//         <NavLink to="/contact" className="btn">
//           Contact
//         </NavLink>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;


// ____________________________________________________________
// import React, { useState } from "react";
// import { NavLink } from "react-router-dom";
// import "./navbar.css";
// // import LoginModal from "../LoginModal";

// const Navbar = () => {
//   // const [isLoginOpen, setLoginOpen] = useState(false);

//   return (
//     <>
//       <nav className="navbar">
//         <div className="logo">SI</div>

//         <ul className="nav-links">
//           <li><NavLink to="/" end>HOME</NavLink></li>
//           <li><NavLink to="/Services">SERVICES</NavLink></li>
//           <li><NavLink to="/blog">BLOG</NavLink></li>
//           <li><NavLink to="/career">CAREER</NavLink></li>
//         </ul>

//         <div className="login">
//           <span className="icon">👤</span>
//           <button  className="login-link">
//            <div id="display_overlay_bg" onclick="hide_the_overlay();"> 
//             login
//            </div>
//           </button>
//           <NavLink to="/contact" className="btn">Contact</NavLink>
//         </div>
//       </nav>

//       {/* ✅ Render Login Modal */}
//       {/* <LoginModal isOpen={isLoginOpen} onClose={() => setLoginOpen(false)} /> */}
//     </>
//   );
// };

// export default Navbar;

import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./navbar.css";

const Navbar = ({ onLoginClick }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="logo">SI</div>

      {/* Hamburger Icon */}
      <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* Nav Links */}
      <ul className={`nav-links ${isOpen ? "open" : ""}`}>
        <li><Link to="/">HOME</Link></li>
        <li><Link to="/Services">SERVICES</Link></li>
        <li><Link to="/blog">BLOG</Link></li>
        <li><Link to="/career">CAREER</Link></li>
        <div className="login">
          <span className="icon">👤</span>
          <button id="login" onClick={onLoginClick}>Login</button>
          <Link to="/contact" className="btn">Contact</Link>
        </div>
      </ul>
    </nav>
  );
};

export default Navbar;
