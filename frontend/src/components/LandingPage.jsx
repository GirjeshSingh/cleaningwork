import React from "react";
import { Link } from "react-router-dom";
import "../styles/LandingPage.css";

function LandingPage() {
  return (
    <div className="landing">
      {/* Header */}
      <header className="landing-header">
        <Link to="/login"><button>Login</button></Link>
        <Link to="/register"><button>Register</button></Link>
      </header>

      {/* Hero / Image */}
      <div className="landing-hero">
        <img src="/placeholder.jpg" alt="Community" />
      </div>

      {/* Content */}
      <section className="landing-content">
        <h1>Welcome to Clean Street</h1>
        <p>Report issues, volunteer, and manage your community together.</p>
      </section>
    </div>
  );
}

export default LandingPage;
