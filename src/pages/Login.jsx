import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function Login() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = () => {
    if (!email) {
      setMessage("Please enter an email.");
      return;
    }

    login(email);
    setMessage("Successfully logged in!");

    setTimeout(() => {
      navigate("/switchstore");
    }, 1000);
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Login</h2>

        <input
          style={styles.input}
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <button style={styles.primaryButton} onClick={handleLogin}>
          Login
        </button>

        {message && (
          <p style={styles.successMessage}>{message}</p>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#f5f1dc"
  },
  card: {
    width: "350px",
    background: "#7A553A",
    padding: "40px",
    borderRadius: "16px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    textAlign: "center"
  },
  title: {
    marginBottom: "10px"
  },
  input: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "14px"
  },
  primaryButton: {
    padding: "10px",
    borderRadius: "8px",
    border: "none",
    background: "#111",
    color: "white",
    fontWeight: "600",
    cursor: "pointer"
  },
  successMessage: {
    marginTop: "10px",
    fontSize: "18px",
    fontWeight: "600",
    color: "green"
  }
};

export default Login;
