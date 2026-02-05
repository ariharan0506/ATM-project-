// import React, { useState } from 'react'
// import { useAuth } from '../../context/AuthContext'

// export default function Login  ()  {

//     const {login} = useAuth();
//     const [username,setUsername] = useState('');
//     const [password,setPassword] = useState('');
//     const [error,setError] = useState(null);

//     const submit = async (e) =>{
//         e.preventDefault();
//         try{
//             await login(username,password);
//             window.location.href = '/dashboard';
//         }catch(err){
//             setError(err.response?.data?.message || 'Login failed');
//         }
//     }


//   return (
//     <div style={{maxWidth:400}}>
//         <h3>Login</h3>
//         {error && 
//         <div style={{color:'red'}}>{error}</div>}

//         <form onSubmit={submit}>
//             <div>
//                 <label htmlFor="name">Username</label>
//                 <input type="text" value={username} onChange={e => setUsername(e.target.value)} />
//             </div>
//             <div>
//                 <label htmlFor="password">Password</label>
//                 <input type="password" value={password} onChange={e => setPassword(e.target.value)} />
//             </div>
//             <button type='submit'>Login</button>
//         </form>

//     </div>
//   )
// }
import React, { useState, useContext } from 'react';
import api from '../../api/api';
import { AuthContext } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/login', { username, password });
      login(res.data.accessToken);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div>
      <h2>Login</h2>
      {error && <p style={{color:'red'}}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <input placeholder="username" type ="text" value={username} onChange={e => setUsername(e.target.value)} />
        <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;
