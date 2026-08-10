import React from 'react'
import {useNavigate} from 'react-router-dom';

function ProtectedRoute({children}) {
    const userdetails=localStorage.getItem('userinfo');
    if (!userdetails){
        return <Navigate to="/login"/>
    }
    return children
 
}

export default ProtectedRoute
