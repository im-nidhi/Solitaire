import { useState } from "react";
import { Link } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase.js";
import { useNavigate } from "react-router-dom";
import '../styles/Login.css'

function Login({ onSuccess ,onRegisterClick}) {
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      alert("Login Successful!");
       if (onSuccess) onSuccess();
      navigate("/student-dashboard"); 
    } catch (error) {
      alert(error.message);
    }
  };


  
  return (
    <div   className="Login-form">
      <form className="form-container" onSubmit={handleLogin} >
        <h2 id="Login-title" >Login</h2>
        <input type="email" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)}/>
        <button type="submit"> Login </button>
      </form>
       <p className="register-text">
    Don’t have an account?{" "}
    <button onClick={onRegisterClick}>Enroll Now</button>
  </p>
    </div>
  );
// }
};

export default Login;

// import React, { useState } from "react";
// import { signInWithEmailAndPassword } from "firebase/auth";
// import { auth } from "../firebase.js";
// import { useNavigate } from "react-router-dom";
// import "../styles/Login.css";

// function Login({ isOpen, onClose }) {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();

//   if (!isOpen) return null; // don’t render if modal is closed

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     try {
//       await signInWithEmailAndPassword(auth, email, password);
//       alert("Login Successful!");
//       onClose(); // close modal after login
//       navigate("/student-dashboard");
//     } catch (error) {
//       alert(error.message);
//     }
//   };

//   return (
//     <div className="modal-overlay">
//       <div className="modal">
//         <form onSubmit={handleLogin}>
//           <h2>Login</h2>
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
// }

// export default Login;
