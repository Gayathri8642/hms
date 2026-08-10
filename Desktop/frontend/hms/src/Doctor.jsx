import React, { useEffect, useState, useMemo } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import "./Doctor.css";
// import Home from './Home'

function Doctor() {
  const [doctor, setDoctors] = useState([]);
  const [search, setSearch] = useState("");
  const [formData, setFormData] = useState({
    name: '',
    salary: '',
    gender: '',
    age: '',
    specialization: ''
  })
  const [editId, setEditId] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      if (editId) {
        const res = await axios.put(`https://doc-back.onrender.com/doctors/${editId}`, formData);
        console.log(res.data);
      }
      else {
        const res = await axios.post("https://doc-back.onrender.com/doctors", formData);
        console.log(res.data);

      }
      await fetchData()
      setFormData({
        name: '',
        salary: '',
        gender: '',
        age: '',
        specialization: ''

      })
    } catch (error) {
      console.log(error);
    } finally {
      console.log("Doctors data");
    }
  }

  function handleEdit(doctorinfo) {
    setFormData({
      name: doctorinfo.name,
      age: doctorinfo.age,
      salary: doctorinfo.salary,
      gender: doctorinfo.gender,
      specialization: doctorinfo.specialization
    }), setEditId(doctorinfo.id)
  }


  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }


  async function fetchData() {
    try {
      const res = await axios.get("https://doc-back.onrender.com/doctors");
      console.log(res.data);
      setDoctors(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      console.log("Doctors data");
    }
  }
  useEffect(() => {
    fetchData();
  }, []);


  const filterDoctors = useMemo(() => {
    console.log("hello filtered data");
    return doctor.filter((i) => {
      return i.name.toLowerCase().includes(search.toLowerCase())
    })

  }, [search])




  async function handleDelete(id) {
    try {
      const res = await axios.delete(`https://doc-back.onrender.com/doctors/${id}`);
      console.log(res.data);
      await fetchData()
    } catch (error) {
      console.log(error);
    } finally {
      console.log("Doctors data");
    }
  }



  return (
    <div className="doctor-container">

      <h1 className="title">🏥 Hospital Management System</h1>

      <div className="doctor-form">

        <h2>{editId ? "Update Doctor" : "Add Doctor"}</h2>

        <form onSubmit={handleSubmit}>

          <div className="input-group">
            <input
              type="text"
              placeholder="Doctor Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
            />

            <input
              type="number"
              placeholder="Age"
              name="age"
              value={formData.age}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <input
              type="text"
              placeholder="Gender"
              name="gender"
              value={formData.gender}
              onChange={handleChange}
            />

            <input
              type="number"
              placeholder="Salary"
              name="salary"
              value={formData.salary}
              onChange={handleChange}
            />
          </div>

          <input
            type="text"
            placeholder="Specialization"
            name="specialization"
            value={formData.specialization}
            onChange={handleChange}
          />

          <button className="submit-btn">
            {editId ? "Update Doctor" : "Add Doctor"}
          </button>

        </form>
      </div>

      <div className="search-box">
        <input
          type="text"
          placeholder="🔍 Search Doctor..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <h2 className="doctor-heading">Doctors</h2>

      <div className="doctor-grid">

        {filterDoctors.length === 0 ? (
          <h2>No Doctors Available</h2>
        ) : (
          filterDoctors.map((doctor) => (
            <div className="doctor-card" key={doctor.id}>
              
              <h3>{doctor.name}</h3>

              <p><strong>Age:</strong> {doctor.age}</p>

              <p><strong>Gender:</strong> {doctor.gender}</p>

              <p><strong>Salary:</strong> ₹ {doctor.salary}</p>

              <p><strong>Specialization:</strong> {doctor.specialization}</p>

              <div className="buttons">

                <Link to={`/doctors/${doctor.id}`}>
                  <button className="view-btn">
                    View
                  </button>
                </Link>

                <button
                  className="edit-btn"
                  onClick={() => handleEdit(doctor)}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => handleDelete(doctor.id)}
                >
                  Delete
                </button>

              </div>

            </div>
          ))
        )}

      </div>

    </div>
  );
}

export default Doctor
