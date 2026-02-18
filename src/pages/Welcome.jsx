import { useNavigate } from "react-router-dom";

function Welcome() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        backgroundColor: "rgb(224, 186, 123)",
      }}
    >
      {/* LEFT CARD */}
      <div
        style={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          style={{
            width: "350px",
            backgroundColor: "#7A553A",
            padding: "50px 40px",
            borderRadius: "20px",
            boxShadow: "0 15px 40px rgba(0,0,0,0.08)",
            textAlign: "center",
          }}
        >
          <h1 style={{ fontSize: "32px", marginBottom: "15px" }}>
            Welcome
          </h1>

          <p style={{ color: "black", marginBottom: "30px" }}>
            One stop. Many choices.
          </p>

          <button
            onClick={() => navigate("/login")}
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "15px",
              borderRadius: "10px",
              border: "none",
              backgroundColor: "#111",
              color: "white",
              fontWeight: "600",
              cursor: "pointer",
            }}
          >
            Login
          </button>

          <button
            onClick={() => navigate("/signup")}
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "10px",
              border: "2px solid #111",
              backgroundColor: "transparent",
              color: "#111",
              fontWeight: "600",
              cursor: "pointer",
            }}
          >
            Sign Up
          </button>
        </div>
      </div>

      {/* RIGHT SIDE LOGO */}
      <div
        style={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor:"rgb(224, 186, 123)", // FIXED HERE
        }}
      >
        <img
          src="/icon.png"
          alt="Logo"
          style={{
            width: "60%",
            maxWidth: "400px",
            objectFit: "contain",
          }}
        />
      </div>
    </div>
  );
}

export default Welcome;
