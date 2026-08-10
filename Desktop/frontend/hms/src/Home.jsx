import React, { useContext } from 'react';
import { HospitalContext } from './App';

function Home() {
  const Apollo = useContext(HospitalContext);

  const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundImage:
      "url('https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1600&q=80')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    fontFamily: "Arial, sans-serif",
  },

  card: {
    background: "rgba(255, 255, 255, 0.9)",
    padding: "40px",
    borderRadius: "15px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
    textAlign: "center",
    width: "450px",
    backdropFilter: "blur(5px)",
  },

  heading: {
    color: "#0f4c81",
    marginBottom: "20px",
    fontSize: "36px",
  },

  ceo: {
    background: "#f8f9fa",
    padding: "12px",
    borderLeft: "5px solid #0f4c81",
    borderRadius: "8px",
    fontSize: "18px",
    color: "#333",
  },
};

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.heading}>🏥 Apollo Hospital</h1>
        <h6 style={styles.ceo}>CEO: {Apollo.CEO}</h6>
      </div>
    </div>
  );
}

export default Home;