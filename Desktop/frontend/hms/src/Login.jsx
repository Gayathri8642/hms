import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    localStorage.setItem('userinfo', username);
    alert("FORM SUBMITTED SUCCESSFULLY");
    navigate('/patients');
  }

  const styles = {
    container: {
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(135deg, #74ebd5, #ACB6E5)",
      fontFamily: "Arial, sans-serif",
    },
    card: {
      background: "#fff",
      padding: "40px",
      borderRadius: "15px",
      width: "350px",
      boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
      textAlign: "center",
    },
    heading: {
      color: "#0f4c81",
      marginBottom: "25px",
      fontSize: "32px",
    },
    input: {
      width: "100%",
      padding: "12px",
      fontSize: "16px",
      border: "1px solid #ccc",
      borderRadius: "8px",
      marginBottom: "20px",
      outline: "none",
      boxSizing: "border-box",
    },
    button: {
      width: "100%",
      padding: "12px",
      backgroundColor: "#0f4c81",
      color: "#fff",
      border: "none",
      borderRadius: "8px",
      fontSize: "16px",
      cursor: "pointer",
    },
    userText: {
      marginTop: "20px",
      color: "#555",
      fontWeight: "bold",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.heading}>Login</h1>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={styles.input}
          />

          <button type="submit" style={styles.button}>
            Submit
          </button>
        </form>

        <p style={styles.userText}>{username}</p>
      </div>
    </div>
  );
}

export default Login;