//rfce
//conditional rendering
// import React,{useState} from 'react'

// function App() {
//   const[count,setCount]=useState(10)
//   const[data,setData]=useState([100,200,300])
//   // let age=10;
//   // if (age<10){
//   //   alert("Invalid")
//   // }
//   // else{
//   //   alert("valid")
//   // }
//   const isAdmin=false
//   return (
//     <div>
//       {
//         isAdmin&&<button>Delete</button>
//       }
//       {
//         data.length===0?"No products available":"products are available"
//       }
//       <h1>{count}</h1>
//       <button disabled={count===0} onClick={()=>setCount((prev)=>Math.max(prev-1,0))}>Decrement</button>
//     </div>
//   )
// }

// export default App



import React, { createContext } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './Home';
import Patients from './Patients';
import Doctor from './Doctor';
import Navbar from './Components/Navbar';
import NotFound from './NotFound';
import SinglePatients from './SinglePatients';
import SingleDoctor from './SingleDoctor';
import Login from './Login';
import ProtectedRoute from './Components/ProtectedRoute';



export const HospitalContext = createContext()
function App() {
  const HospitalDetails = {
    CEO: 'Gayathri',
    COFOUNDER: 'Bhanu',
    Manager: 'Satyanarayana'
  }
  return (
    <>
      <HospitalContext.Provider value={HospitalDetails}>
        <BrowserRouter>
          <Navbar />
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path="/patients" element={
              <ProtectedRoute>
                <Patients />
              </ProtectedRoute>
            } />
            <Route path='/doctors' element={
              <ProtectedRoute>
                <Doctor />
              </ProtectedRoute>} />
            <Route path="*" element={<NotFound />} />
            <Route path='/doctors/:id' element={<SingleDoctor />} />
            <Route path="/patients/:id" element={<SinglePatients />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </BrowserRouter>
      </HospitalContext.Provider>
    </>
  )
}

export default App;
















