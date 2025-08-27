

import React, { useState } from "react";
import "./Login.css";
import Dashboard from "./Dashboard"; // import the Dashboard component

export default function Login() {
  const [isRightPanelActive, setIsRightPanelActive] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false); // track login status

  // Handle Sign In
  const handleSignIn = (e) => {
    e.preventDefault(); 
    // here you can add backend auth logic (API/Firebase validation)
    setIsLoggedIn(true); 
  };

  // If logged in → show Dashboard
  if (isLoggedIn) {
    return <Dashboard />;
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{
        backgroundImage: "url('/container.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        width: "100vw",
        height: "100vh",
      }}
    >
      {/* Nav Bar */}
      <nav className="nav-main">
        <div className="logo">
          <h2> IMPORT_EXPORT </h2>
          <span>आयात-निर्यात केंद्र</span>
        </div>
        <ul className="menu">
          <li>
            Business ▾
            <ul className="dropdown">
              <li>Export Services</li>
              <li>Import Services</li>
              <li>Consulting</li>
            </ul>
          </li>
          <li>
            Port Details ▾
            <ul className="dropdown">
              <li>Chennai Port</li>
              <li>Visakhapatnam Port</li>
              <li>Mumbai Port</li>
              <li>Kolkata Port</li>
              <li>JNPT</li>
            </ul>
          </li>
          <li>
            Freight Services ▾
            <ul className="dropdown">
              <li>Sea Freight</li>
              <li>Train Freight</li>
              <li>Land Transport</li>
            </ul>
          </li>
          <li>
            DATA ▾
            <ul className="dropdown">
              <li>Market Data</li>
              <li>Trade Statistics</li>
            </ul>
          </li>
          <li>
            About Us ▾
            <ul className="dropdown">
              <li>Our Story</li>
              <li>Team</li>
              <li>Contact</li>
            </ul>
          </li>
        </ul>
        <button className="track-btn">Track Shipment</button>
      </nav>

      {/* Login Container */}
      <div
        className={`container ${isRightPanelActive ? "right-panel-active" : ""}`}
        id="container"
      >
        {/* Sign Up */}
        <div className="form-container sign-up-container">
          <form>
            <h1>Create Account</h1>
            <input type="text" placeholder="Enter Name of Authorized Person*" />
            <input type="text" placeholder="Enter Name of Organisation*" />
            <input type="text" placeholder="Enter Category of Exporters*" />
            <input type="email" placeholder="Enter Email ID*" />
            <input type="password" placeholder="Create Password*" />
            <button type="button">Sign Up</button>
          </form>
        </div>

        {/* Sign In */}
        <div className="form-container sign-in-container">
          <form onSubmit={handleSignIn}>
            <h1>Sign In</h1>
            <input type="email" placeholder="Email" />
            <input type="password" placeholder="Password" />
            <button type="submit">Sign In</button>
          </form>
        </div>

        {/* Overlay */}
        <div className="overlay-container">
          <div className="overlay">
            <div className="overlay-panel overlay-left">
              <h1>Welcome Back!</h1>
              <p>To keep connected please login with your info</p>
              <button type="button" onClick={() => setIsRightPanelActive(false)}>
                Sign In
              </button>
            </div>
            <div className="overlay-panel overlay-right">
              <h1>Hello, User!</h1>
              <p>Enter your details and start your journey</p>
              <button type="button" onClick={() => setIsRightPanelActive(true)}>
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
