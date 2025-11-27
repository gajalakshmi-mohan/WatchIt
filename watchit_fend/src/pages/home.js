import "./home.css";
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function HomePage() {
  const navigate = useNavigate();

  useEffect(() => {
    const userToken = localStorage.getItem("userToken");
    if (!userToken) {
      navigate("/login");
    }
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };
  return (
    <div class="profile-card">
      <div class="avatar">JD</div>

      <h3>John Doe</h3>
      <p>Email: johndoe@gmail.com</p>

      <button class="logout-btn" onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}
export default HomePage;
