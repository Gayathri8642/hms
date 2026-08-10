import React from 'react'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom';


function Navbar() {
  let userdetails=localStorage.getItem('userinfo');
  const navigate=useNavigate();
  function handlelogout(){
    localStorage.removeItem('userinfo');
    navigate('/login')
  }
  return (
    <div id="navbar">
        <style>{

            `
            *{
            margin:0%;
            }
            #navbar{
            background-color:black;
            display:flex;
            flex-direction:flex-row;
            justify-content:space-around;
            padding:10px;
            }

            #connection{
            color:white;
            }
            `
            }
            
        </style>
        <Link to="/" id="connection">Apollo</Link>
        <Link to="/patients" id="connection">Patients Information</Link>
        <Link to="/doctors" id="connection">Experienced Doctors</Link>
        {
          (!userdetails)?<Link to="/login" id ="connection">login</Link>:
          <button onClick={handlelogout}>Logout</button>
        }
      
    </div>
  )
}

export default Navbar
