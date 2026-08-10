import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import "./SinglePatients.css";

function SinglePatients() {
  const { id } = useParams();
  const [patients, setPatients] = useState({});

  async function fetchData() {
    try {
      const res = await axios.get(
        `https://doc-back.onrender.com/patients/${id}`
      );
      console.log(res.data);
      setPatients(res.data);
    } catch (error) {
      console.log("Error Message " + error);
    } finally {
      console.log("PATIENTS DATA");
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="single-patient-container">
      <div className="patient-card">
        <h2>Patient Details</h2>

        <p className="patient-id">
          <strong>ID:</strong> {id}
        </p>

        <div className="patient-info">
          <span>Patient Name:</span> {patients.name}
        </div>

        <div className="patient-info">
          <span>Doctor Name:</span> {patients.doctor?.name}
        </div>

        <div className="patient-info">
          <span>Disease:</span> {patients.disease}
        </div>

        <div className="patient-info">
          <span>Gender:</span> {patients.gender}
        </div>

        <div className="patient-info">
          <span>Age:</span> {patients.age}
        </div>
      </div>
    </div>
  );
}

export default SinglePatients;