import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const NavBar = () => {
  const [theme, setTheme] = useState("light");
  const navigate = useNavigate();

  const handleThemeChange = (event) => {
    const selectedTheme = event.target.value;
    setTheme(selectedTheme);
    localStorage.setItem("chit-chatTheme", selectedTheme);
    document.documentElement.setAttribute("data-theme", selectedTheme);
  };

  useEffect(() => {
    const savedTheme = localStorage.getItem("chit-chatTheme") || "light";
    document.documentElement.setAttribute("data-theme", savedTheme);
    setTheme(savedTheme);
  }, []);

  return (
    <nav className="sticky top-0 z-50 bg-base-100/80 backdrop-blur border-b border-base-300">
      <div className="navbar max-w-7xl mx-auto px-4">
        
        {/* Logo */}
        <div className="flex-1">
          <h1
            onClick={() => navigate("/")}
            className="text-2xl font-bold tracking-tight cursor-pointer hover:text-primary transition"
          >
            Chatly
          </h1>
        </div>

        {/* Links */}
        <div className="hidden md:flex gap-6 mr-6 text-sm font-medium">
          <span
            onClick={() => navigate("/")}
            className="cursor-pointer hover:text-primary transition"
          >
            Home
          </span>
          <span
            onClick={() => navigate("/about")}
            className="cursor-pointer hover:text-primary transition"
          >
            About
          </span>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            className="btn btn-primary btn-sm px-5"
            onClick={() => navigate("/login")}
          >
            Login
          </button>

          <button
            className="btn btn-outline btn-sm px-5"
            onClick={() => navigate("/register")}
          >
            Register
          </button>

          <select
            className="select select-bordered select-sm min-w-[130px]"
            onChange={handleThemeChange}
            value={theme}
          >
            <option value="light">Light</option>
            <option value="dark">Dark</option>
            <option value="claude">Claude</option>
            <option value="spotify">Spotify</option>
            <option value="vscode">VSCode</option>
            <option value="black">Black</option>
            <option value="corporate">Corporate</option>
            <option value="ghibli">Ghibli</option>
            <option value="gourmet">Gourmet</option>
            <option value="luxury">Luxury</option>
            <option value="mintlify">Mintlify</option>
            <option value="pastel">Pastel</option>
            <option value="perplexity">Perplexity</option>
            <option value="shadcn">Shadcn</option>
            <option value="slack">Slack</option>
            <option value="soft">Soft</option>
            <option value="valorant">Valorant</option>
          </select>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
