// import { useState } from "react";
// import { createUserWithEmailAndPassword } from "firebase/auth";
// import { auth } from "../firebase";
// import { useNavigate } from "react-router-dom";
// import '../styles/register.css'

// function Register(onLoginClick) {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();

//   const handleRegister = async (e) => {
//     e.preventDefault();
//     try {
//       await createUserWithEmailAndPassword(auth, email, password);
//       alert("Registration Successful!");
//       navigate("/student-dashboard"); // redirect after register
//     } catch (error) {
//       alert(error.message);
//     }
//   };

//    return (<>
//     <div className="register-container">
//       <form onSubmit={handleRegister} className="register-form">
//         <h2>Register</h2>
//         <input
//           type="email"
//           placeholder="Email"
//           onChange={(e) => setEmail(e.target.value)}
//         />
//         <input
//           type="password"
//           placeholder="Password"
//           onChange={(e) => setPassword(e.target.value)}
//         />
//         <button type="submit">Register</button>
//       </form>
//       <p className="login-text">
//   Already have an account?{" "}
//   <button type="button" onClick={onLoginClick} className="login-link-btn">
//     Login here
//   </button>
// </p>

//     </div>
//     </>
//   );
  
// }

// export default Register;


import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";
import '../styles/register.css';

function Register({ onLoginClick }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      alert("Registration Successful!");
      navigate("/student-dashboard"); // redirect after register
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="register-container">
      <form onSubmit={handleRegister} className="register-form">
        <h2>Register</h2>
        <input
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">Register</button>
      </form>

      <p className="login-text">
        Already have an account?{" "}
        <button
          type="button"
          onClick={onLoginClick}
          className="login-link-btn"
        >
          Login here
        </button>
      </p>
    </div>
  );
}

export default Register;
