import React, { useState } from "react";
import { Link } from "react-router-dom";
import useFetch from "./useFetch";
import "./Doctor.css";

function Patients() {
  const { data, load, error } = useFetch(
    "https://doc-back.onrender.com/patients"
  );

  const [search, setSearch] = useState("");

  if (load) {
    return <h1>Loading...</h1>;
  }

  if (error) {
    return <h1>Error...</h1>;
  }

  const filteredPatients = data.filter((patient) => {
    return (
      patient.name.toLowerCase().includes(search.toLowerCase()) ||
      patient.age.toString().includes(search)
    );
  });

  return (
    <div className="doctor-container">

      <h1 className="title">🏥 Hospital Management System</h1>

      <input
        type="text"
        placeholder="Search Patient"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <h2>Patients List</h2>

      {filteredPatients.length === 0 ? (
        <h3>No Patients Found</h3>
      ) : (
        filteredPatients.map((patient) => (
          <div key={patient.id} className="doctor-card">

            <h3>{patient.name}</h3>

            <p>Age : {patient.age}</p>

            <p>Gender : {patient.gender}</p>

            <p>Disease : {patient.disease}</p>

            <p>
              Doctor :{" "}
              {patient.doctor ? patient.doctor.name : "Not Assigned"}
            </p>

            <Link to={`/patients/${patient.id}`}>
              <button>View Patient</button>
            </Link>

          </div>
        ))
      )}

    </div>
  );
}

export default Patients;