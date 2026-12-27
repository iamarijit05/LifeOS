import { Search, Bell, ChevronDown } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { Sun, Moon } from "lucide-react";

function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const today = new Date();

  const formattedDate = today.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <header className="navbar">
      <div className="navbar-date">
        <span>Welcome back!</span>
        <p>{formattedDate}</p>
      </div>

      <div className="navbar-actions">
        <div className="search-box">
          <Search size={18} />
          <input type="text" placeholder="Search anything..." />
        </div>

        <button className="notification-btn">
          <Bell size={20} />
          <span className="notification-dot"></span>
        </button>

        <button className="theme-toggle" onClick={toggleTheme}>
          {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
          {theme === "dark" ? "Light Mode" : "Dark Mode"}
        </button>

        <div className="profile">
          <div className="profile-avatar">A</div>
          <div className="profile-info">
            <h4>Arijit Das</h4>
            <span>Personal Account</span>
          </div>

          <ChevronDown size={16} />
        </div>
      </div>
    </header>
  );
}

export default Navbar;
