// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App

// import React,{useState} from 'react'
// import './styles/global.css'
// import ScrollToTop from './Components/ScrollToTop'
// import Navbar from './Components/Header/Navbar'
// import Footer from './Components/Footer/Footer'
// import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
// import Home from './Pages/Home'
// import Services from './Pages/Services'
// import Blog from './Pages/Blog'
// import Contact from './Pages/Contact'
// import Career from './Pages/Career'
// import Login from './Pages/Login'
// import Register from './Pages/Register'
// import Modal from './Components/Modal'
// import './styles/style.css'
// import StudentDashboard from './Components/StudentDashboard/StudentDashboard'

// const App = () => {
//   const [isLoginOpen, setIsLoginOpen] = useState(false);
//   const [isRegisterOpen, setIsRegisterOpen] = useState(false);


//   return (
//     <>
//       <Router>
//         <ScrollToTop/>
//         <Navbar onLoginClick={() => setIsLoginOpen(true)} />
//         <Routes>
//           <Route path='/' element={<Home onRegisterClick={() => setIsRegisterOpen(true)}/>} />
//           <Route path='/Services' element={<Services/>}></Route>
//           <Route path='/blog' element={<Blog/>}></Route>
//           <Route path='/contact' element={<Contact/>}></Route>
//           <Route path='/career' element={<Career/>}></Route>
//           {/* <Route path='/student-dashboard' element={<StudentDashboard/>}></Route> */}
//           {/* <Route path='/login' element={<Login/>}></Route> */}
//           {/* <Route path='/register' element={<Register/>}></Route> */}
//         </Routes>
//         <Footer/>
//        <Modal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)}>
//           <Login onSuccess={() => setIsLoginOpen(false)} />
//       </Modal>
//       <Modal isOpen={isRegisterOpen} onClose={() => setIsRegisterOpen(false)}>
//         <Register />
//       </Modal>
//        </Router>
//     </>
//   )
// }

// export default App


import React, { useState } from 'react'
import './styles/global.css'
import ScrollToTop from './Components/ScrollToTop'
import Navbar from './Components/Header/Navbar'
import Footer from './Components/Footer/Footer'
import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom'
import Home from './Pages/Home'
import Services from './Pages/Services'
import Blog from './Pages/Blog'
import Contact from './Pages/Contact'
import Career from './Pages/Career'
import Login from './Pages/Login'
import Register from './Pages/Register'
import Modal from './Components/Modal'
import './styles/style.css'
import StudentDashboard from './Components/StudentDashboard/StudentDashboard'
import CardDetails from './Components/Cards/CardDetails'

// Layout with Navbar + Footer
const MainLayout = ({ onLoginClick, onRegisterClick }) => (
  <>
    <Navbar onLoginClick={onLoginClick} />
    <Outlet />
    <Footer />
  </>
)

// Layout without Navbar + Footer
const DashboardLayout = () => (
  <>
    <Outlet />
  </>
)

const App = () => {
  const [isLoginOpen, setIsLoginOpen] = useState(false)
  const [isRegisterOpen, setIsRegisterOpen] = useState(false)

  return (
    <Router>
      <ScrollToTop />
      <Routes>
        {/* Routes with Navbar + Footer */}
        <Route
          element={
            <MainLayout
              onLoginClick={() => setIsLoginOpen(true)}
              onRegisterClick={() => setIsRegisterOpen(true)}
            />
          }
        >
          <Route path="/" element={<Home onRegisterClick={() => setIsRegisterOpen(true)} />} />
          <Route path="/services" element={<Services />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/career" element={<Career />} />
          <Route path="/services/:id" element={<CardDetails/>}/>
        </Route>

        {/* Routes without Navbar + Footer */}
        <Route element={<DashboardLayout />}>
          <Route path="/student-dashboard" element={<StudentDashboard />} />
        </Route>
      </Routes>

      {/* Modals (global, outside layouts) */}
      {/* <Modal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)}>
        <Login onSuccess={() => setIsLoginOpen(false)} />
      </Modal> */}

      <Modal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)}>
  <Login 
    onSuccess={() => setIsLoginOpen(false)} 
    onRegisterClick={() => {
      setIsLoginOpen(false);   // close login modal
      setIsRegisterOpen(true); // open register modal
    }} 
  />
</Modal>

<Modal isOpen={isRegisterOpen} onClose={() => setIsRegisterOpen(false)}>
  <Register 
    onLoginClick={() => {
      setIsRegisterOpen(false); // close register modal
      setIsLoginOpen(true);     // open login modal
    }} 
  />
</Modal>


      {/* <Modal isOpen={isRegisterOpen} onClose={() => setIsRegisterOpen(false)}>
        <Register />
      </Modal> */}
    </Router>
  )
}

export default App
