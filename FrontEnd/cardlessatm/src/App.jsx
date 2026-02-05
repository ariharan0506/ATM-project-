// import { useState } from 'react'
// import './App.css'
// import { useAuth } from './context/AuthContext'
// import { Link, Route, Routes } from 'react-router-dom';
// import Register from './pages/Register';
// import Login from './pages/Login';
// import ProtectedRoute from './components/ProtectedRoute';
// import Dashboard from './pages/Dashboard';

// function App() {
//   const {user,setUser} = useAuth();

//   return (
//     <>
//      <div style={{padding:20}}>
//       <nav style={{marginBottom:20}}>
//         <Link to="/">Home</Link>
//         {!user && <Link to="/login">Login</Link>}
//         {!user && <Link to="/register">Register</Link>}
//         {user && <Link to="/dashboard">Dashboard</Link>}

//         {user && <button onClick={()=> logout()}>Logout</button>} 
//       </nav>

//       <Routes>
//         <Route path='/' element={<div>Welcome  use login/register</div>}></Route>
//         <Route path='/login' element={<Login/>}/>
//         <Route path='/register' element={<Register/>}/>
//         <Route path='/dashboard' element={<ProtectedRoute><Dashboard/></ProtectedRoute>}/>
//       </Routes>

//      </div>
//     </>
//   )
// }

// export default App

import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Dashboard from './pages/Dashboard';
import AdminUsers from './pages/AdminUsers';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      
      <Route 
        path="/dashboard" 
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } 
      />

      <Route 
        path="/admin/users" 
        element={
          <ProtectedRoute requiredRole="ROLE_ADMIN">
            <AdminUsers />
          </ProtectedRoute>
        } 
      />
    </Routes>
  );
}

export default App;

