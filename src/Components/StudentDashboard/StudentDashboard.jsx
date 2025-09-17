import React, { useEffect, useState } from "react";
import { auth } from "../../firebase";
import { useNavigate } from "react-router-dom";
import "./student-dashbord.css";

function StudentDashboard() {
  const [userEmail, setUserEmail] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user) {
        setUserEmail(user.email);
      } else {
        navigate("/login"); // redirect if not logged in
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  const handleLogout = async () => {
    await auth.signOut();
    navigate("/");
  };

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <ul>
          <li>Profile</li>
          <li>Notifications</li>
          <li>Applications</li>
          <li onClick={handleLogout} className="logout-btn">Logout</li>
        </ul>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="dashboard-header">
          <h1>Welcome, {userEmail}</h1>
        </header>

        <section className="status-card">
          <h2>Application Status</h2>
          <p>Your current status: <span className="pending">Pending</span></p>
        </section>

        <section className="notifications">
          <h2>Notifications</h2>
          <ul>
            <li>Your application is under review.</li>
            <li>Check your email for updates.</li>
          </ul>
        </section>
      </main>
    </div>
  );
}

export default StudentDashboard;
