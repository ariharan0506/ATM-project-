// import React, { useEffect, useState } from 'react'
// import { useAuth } from '../context/AuthContext';
// import api from '../api/api';

// export default function Dashboard  () {

//     const  [profile,setProfile] = useState(null);
//     const {user} = useAuth();

//     useEffect(()=>{
//         api.get('/user/profile').then(res => setProfile(res.data)).catch(()=>{});
//     },[])


//   return (
//     <div>
//         <h3>Dashboard</h3>
//         <h1>Logged in as : {user?.username}</h1>
//         {profile && <>
//         <div>Roles: {profile.roles.join(',')}</div>
//         </>}
//     </div>
//   )
// }

import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../api/api';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const [profile, setProfile] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/user/profile')
      .then(res => setProfile(res.data))
      .catch(() => logout());
  }, []);

  return (
    <div>
      <h2>Dashboard</h2>
      {profile && (
        <div>
          <p>Username: {profile.username}</p>
          <p>Roles: {profile.roles.join(', ')}</p>
        </div>
      )}
      <button onClick={() => { logout(); navigate('/login'); }}>Logout</button>
    </div>
  );
};

export default Dashboard;
