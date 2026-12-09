import React from "react";

export default function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <a href="#!" className="logo">
          Start Bootstrap
        </a>

        <nav className="navbar">
          <a href="#!" className="active">
            Home
          </a>
          <a href="#!">About</a>
          <a href="#!">Services</a>
          <a href="#!">Contact</a>
        </nav>
      </div>
    </header>
  );
}
