import { useState } from "react";
import { useNavigate } from "react-router-dom";


function Settings() {
  const navigate = useNavigate();

  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);

    if (!darkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  };

  const handleNotifications = () => {
    alert(
      "📢 Notifications Settings\n\nEmail Notifications: ON\nSMS Alerts: OFF"
    );
  };

  const handleLogout = () => {
    localStorage.clear();
    alert("✅ Logged Out Successfully");
    navigate("/");
  };

  return (
    <div className="settings-container">

      <div className="settings-top">
        <button
          className="back-btn"
          onClick={() => navigate("/")}
        >
          ⬅ Back to Dashboard
        </button>
      </div>

      <div className="settings-header">
        <h1>⚙️ Settings</h1>
        <p>
          Manage your Student ERP Dashboard preferences and account settings.
        </p>
      </div>

      <div className="settings-grid">

        <div className="setting-card">
          <h2>🌙 Dark Mode</h2>
          <p>Switch between light and dark theme.</p>

          <button
            className="setting-btn"
            onClick={toggleDarkMode}
          >
            {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>
        </div>

        <div className="setting-card">
          <h2>👤 Profile</h2>

          <p>Administrator Profile</p>

          <h3>Admin</h3>

          <p>admin@studentms.com</p>
        </div>

        <div className="setting-card">
          <h2>🔔 Notifications</h2>

          <p>Email Notifications : ON</p>

          <p>SMS Alerts : OFF</p>

          <button
            className="setting-btn"
            onClick={handleNotifications}
          >
            Manage
          </button>
        </div>

        <div className="setting-card">
          <h2>🚪 Logout</h2>

          <p>Exit the Student Management System.</p>

          <button
            className="logout-btn"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>

      </div>
    </div>
  );
}

export default Settings;