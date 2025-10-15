
import React, { useState, useEffect } from "react";

function App() {
  const [theme, setTheme] = useState("light");

  // Load saved theme from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      setTheme(savedTheme);
      document.body.style.backgroundColor =
        savedTheme === "light" ? "#f8f9fa" : "#121212";
      document.body.style.color = savedTheme === "light" ? "#000" : "#fff";
    }
  }, []);

  // Toggle theme and save to localStorage
  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.body.style.backgroundColor =
      newTheme === "light" ? "#f8f9fa" : "#121212";
    document.body.style.color = newTheme === "light" ? "#000" : "#fff";
  };

  // Styles (inline CSS)
  const containerStyle = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    transition: "background-color 0.5s ease, color 0.5s ease",
  };

  const cardStyle = {
    textAlign: "center",
    padding: "40px",
    borderRadius: "16px",
    boxShadow: "0 4px 15px rgba(0, 0, 0, 0.2)",
    backgroundColor: theme === "light" ? "#ffffff" : "#1e1e1e",
    color: theme === "light" ? "#000" : "#fff",
    transition: "background-color 0.5s ease, color 0.5s ease",
  };

  const buttonStyle = {
    marginTop: "20px",
    padding: "12px 24px",
    fontSize: "16px",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    transition: "transform 0.3s ease, background-color 0.3s ease",
    backgroundColor: theme === "light" ? "#222" : "#f1f1f1",
    color: theme === "light" ? "white" : "black",
  };

  const handleHover = (e) => {
    e.target.style.transform = "scale(1.05)";
  };

  const handleLeave = (e) => {
    e.target.style.transform = "scale(1)";
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h1>{theme === "light" ? "Light Mode ☀️" : "Dark Mode 🌙"}</h1>
        <button
          style={buttonStyle}
          onClick={toggleTheme}
          onMouseEnter={handleHover}
          onMouseLeave={handleLeave}
        >
          Switch to {theme === "light" ? "Dark" : "Light"} Theme
        </button>
      </div>
    </div>
  );
}

export default App;
