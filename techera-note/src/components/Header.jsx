import React, { useContext, useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";
import { techList } from "../data/techList"; // centralized tech list

export default function Header() {
  const { user, logout } = useContext(AuthContext);
  const [darkMode, setDarkMode] = useState(false);
  const [techOpen, setTechOpen] = useState(false);
  const closeTimeout = useRef(null);

  // Apply dark mode to <html>
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  // Dropdown handlers (stable with delay)
  const handleMouseEnter = () => {
    if (closeTimeout.current) clearTimeout(closeTimeout.current);
    setTechOpen(true);
  };

  const handleMouseLeave = () => {
    closeTimeout.current = setTimeout(() => setTechOpen(false), 200);
  };

  return (
    <header className="bg-white dark:bg-gray-900 shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <h1 className="text-xl font-bold text-blue-600 dark:text-blue-300">
          TechEra-Note
        </h1>

        {/* Navigation */}
        <nav className="flex space-x-6 text-gray-700 dark:text-gray-200 relative">
          <Link to="/">Home</Link>

          {/* Tech Dropdown */}
          <div
            className="relative"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <button className="hover:text-blue-500">Tech ▾</button>
            {techOpen && (
              <ul className="absolute left-0 mt-2 w-44 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded shadow-lg z-50">
                {techList.map((tech) => (
                  <li
                    key={tech.slug}
                    className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    <Link to={`/tech/${tech.slug}`}>{tech.name}</Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <Link to="/notes">Notes</Link>
          <Link to="/books">Books</Link>
          <Link to="/about">About Us</Link>
        </nav>

        {/* Right side buttons */}
        <div className="flex items-center space-x-4">
          {user ? (
            <button
              onClick={logout}
              className="px-4 py-2 rounded bg-red-500 text-white hover:bg-red-600"
            >
              Logout
            </button>
          ) : (
            <>
              <Link
                to="/login"
                className="px-4 py-2 rounded bg-green-500 text-white hover:bg-green-600"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="px-4 py-2 rounded bg-blue-500 text-white hover:bg-blue-600"
              >
                Signup
              </Link>
            </>
          )}

          {/* Dark mode toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="px-3 py-2 rounded bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200"
          >
            {darkMode ? "🌙 Dark" : "☀️ Light"}
          </button>
        </div>
      </div>
    </header>
  );
}
