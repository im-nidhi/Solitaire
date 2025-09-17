// import React, { useState } from "react";
// import { signInWithEmailAndPassword } from "firebase/auth";
// import { auth } from "../firebase.js";
// import { useNavigate } from "react-router-dom";
// import "../styles/Login.css";

// const LoginModal = ({ isOpen, onClose }) => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();

//   if (!isOpen) return null;

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     try {
//       await signInWithEmailAndPassword(auth, email, password);
//       alert("Login Successful!");
//       onClose(); // close modal
//       navigate("/student-dashboard");
//     } catch (error) {
//       alert(error.message);
//     }
//   };

//   return (
//     <div className="Login-overlay" onClick={onClose}>
//       <div className="Login-form" onClick={(e) => e.stopPropagation()}>
//         <form onSubmit={handleLogin}>
//           <h2 id="Login-title">Login</h2>
//           <input
//             type="email"
//             placeholder="Email"
//             onChange={(e) => setEmail(e.target.value)}
//           />
//           <input
//             type="password"
//             placeholder="Password"
//             onChange={(e) => setPassword(e.target.value)}
//           />
//           <button type="submit">Login</button>
//           <button type="button" className="close-btn" onClick={onClose}>
//             Close
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };

//  default LoginModal;


// Modal.js
