import { useNavigate } from "react-router-dom";
import "./welcome.css";

function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="welcome-wrapper">
      <div className="welcome-box">

        <div className="logo-card">
          <img src="/icon.png" alt="Logo" className="logo-img" />
        </div>

        <button
          className="start-btn"
          onClick={() => navigate("/login")}
        >
          Get Started
        </button>

      </div>
    </div>
  );
}

export default Welcome;