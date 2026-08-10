import React from 'react'
import { useNavigate } from 'react-router-dom'


function NotFound() {
  const navigate=useNavigate()
  return (
    <div>
      <button onClick={()=>navigate('/')}>Home</button>
      <p> Redirect to Home page....</p>
      <img src="https://cdn.dribbble.com/userupload/23788978/file/original-56bc17318a8b3c5f15a378c9ea63983e.gif" width="60%" style={{marginLeft:"20%"}}/>
      
    </div>
  )
}

export default NotFound
