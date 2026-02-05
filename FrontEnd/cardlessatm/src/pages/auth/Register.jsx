// import React from 'react'
// import { useState } from 'react';
// import { useAuth } from '../../context/AuthContext'

// export default function Register ()  {

//     const {register} = useAuth();

//    const [username,setUsername] = useState('');
//    const [password,setPassword] = useState('');
//    const [mobile,setMobile] = useState('');

//    const submit =async (e) => {
//     e.preventDefault();
//     try{
//         await register(username,password,mobile);
//         window.location.href = "/dahboard";
//     }catch(err){
//         console.log(err);
//     }
//    }


//   return (
//     <div style={{maxWidth:400}}>
//         <h3>Register</h3>
//         <form onSubmit={submit}>
//             <div>
//                 <label htmlFor="username">Username: </label>
//                 <input type="text" value={username} onChange={e =>setUsername(e.target.value)}/>
//             </div>
//             <div>
//                 <label htmlFor="password">Password: </label>
//                 <input type="password" value={password} onChange={e =>setPassword(e.target.value)}/>
//             </div>
//                         <div>
//                 <label htmlFor="mobile">Mobile: </label>
//                 <input type="text" value={mobile} onChange={e =>setMobile(e.target.value)}/>
//             </div>
//             <button type='submit'>Register</button>
//         </form>
//     </div>

//   )
// }

import React, { useState, useContext } from 'react';
import api from '../../api/api';
import { AuthContext } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/register', { username, mobile, password });
      login(res.data.accessToken);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div>
      <h2>Register</h2>
      {error && <p style={{color:'red'}}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <input placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} />
        <input placeholder="mobile" value={mobile} onChange={e => setMobile(e.target.value)} />
        <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default Register;
