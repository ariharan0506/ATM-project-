// import React, { createContext, useEffect, useState } from 'react'
// import api, { clearToken, getAccessToken, setAccessToken } from '../api/api';
// import { useContext } from 'react';


// const AuthContext = createContext();

// export const AuthProvider = ({children}) => {

//     const [user,setUser] = useState(null);

//     useEffect(()=>{
//         const token = getAccessToken();
//         if(token){
//             try{
//                 const payload = JSON.parse(atob(token.split('.')[1]));
//                 setUser({username: payload.sub , roles: payload.roles || []});
//                 setAccessToken(token);
//             }catch(e){
//                 console.log(e);
//             }
//         }
//     },[])

//     const login = async (username,password) =>{
//         const resp = await api.post('/auth/login', {username, password});
//         const responseData = resp.data;
//         setAccessToken(responseData.accessToken);

//         const payload = JSON.parse(atob(responseData.accessToken.split('.')[1]));
//         setUser({username: payload.sub,roles: payload.roles || []});
//     }

//     const register = async (username,password,mobile) =>{
//         const resp = await api.post("/auth/register",{username,password,mobile});
//         const responseData = resp.data;
//         setAccessToken(responseData.accessToken);
//         const payload = JSON.parse(atob(responseData.accessToken.split('.')[1]));
//         setUser({username: payload.sub,roles:payload.roles || []});
//     }

//     const logout = () =>{
//         clearToken();
//         setUser(null);
//         window.location.href = '/login';
//     }

//   return <AuthContext.Provider value={{user,login,register,logout}}>{children}</AuthContext.Provider>

// }

// export function useAuth(){
//     return useContext(AuthContext);
// }


import React, { createContext, useState, useEffect } from 'react';
import api, { setAuthToken } from '../api/api';
import { storeToken, getToken, removeToken } from '../utils/storage';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = getToken();
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        setUser({ email: payload.sub, roles: payload.roles || [] });
        setAuthToken(token);
      } catch {
        removeToken();
      }
    }
  }, []);

  const login = (token) => {
    storeToken(token);
    const payload = JSON.parse(atob(token.split('.')[1]));
    setUser({ username: payload.sub, roles: payload.roles || [] });
    setAuthToken(token);
  };

  const logout = () => {
    removeToken();
    setUser(null);
    setAuthToken(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

