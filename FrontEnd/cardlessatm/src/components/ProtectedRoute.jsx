// import React from 'react'
// import { useAuth } from '../context/AuthContext'
// import { Navigate } from 'react-router-dom'

// export default function ProtectedRoute  ({children,role}) {

//     const {user} = useAuth();
//     if(!user) return <Navigate to="/login" replace/>

//     if(role && !user.role.includes(role)) return <div>Access denied</div>

//   return children;

// }

import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const ProtectedRoute = ({ children, requiredRole }) => {
  const { user } = useContext(AuthContext);

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (requiredRole && !user.roles.includes(requiredRole)) {
    return <Navigate to="/dashboard" />;
  }

  return children;
};

export default ProtectedRoute;


