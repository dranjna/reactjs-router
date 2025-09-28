import { useState } from "react";

import "./App.css";
import Home from "./Home";
import About from "./About";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Blog from "./Blog";
function App() {
  return (
    <>
      <BrowserRouter>
        <nav className="navbar">
          <Link to="/" className="nav-link">
            Home
          </Link>
          <Link to="/about" className="nav-link">
            About
          </Link>
          <Link to="/blog" className="nav-link">
            Blog
          </Link>
        </nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/blog" element={<Blog />} />
        </Routes>
      </BrowserRouter>

      {/* <Home />
      <About /> */}
    </>
  );
}

export default App;
