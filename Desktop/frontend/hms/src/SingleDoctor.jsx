import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import "./Doctor.css";

function SingleDoctor() {
  const { id } = useParams();
  const [doctor, setDoctor] = useState({});

  async function fetchData() {
    try {
      const res = await axios.get(`https://doc-back.onrender.com/doctors/${id}`);
      console.log(res);
      setDoctor(res.data);
    } catch (error) {
      console.log("error message: ", error);
    } finally {
      console.log("Doctor data");
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="single-patient-container">
      <div className="patient-card">
        <h2>👨‍⚕️ Dr. {doctor.name}</h2>

        <p className="patient-id">
          <strong>Doctor ID:</strong> {doctor.id}
        </p>

        <div className="patient-info">
          <span>Age:</span> {doctor.age}
        </div>

        <div className="patient-info">
          <span>Gender:</span> {doctor.gender}
        </div>

        <div className="patient-info">
          <span>Specialization:</span> {doctor.specialization}
        </div>

        <div className="patient-info">
          <span>Salary:</span> ₹{Number(doctor.salary || 0).toLocaleString()}
        </div>
      </div>
    </div>
  );
}

export default SingleDoctor;