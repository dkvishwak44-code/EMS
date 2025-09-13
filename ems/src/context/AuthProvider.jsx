import React, { createContext, useEffect, useState } from 'react'
import { getLocalStorage, setLocalStorage } from '../utils/localStorage';
import Login from '../components/Auth/Login';
 export const AuthContext = createContext();

 export const AuthProvider = ({children}) => {

const [userData, setUserData] = useState(null);


useEffect(() => {
  localStorage.clear();
  setLocalStorage();
  const {employees , admin} = getLocalStorage();
  setUserData({employees,admin})

}, [])







  return (
    <div>
      <AuthContext.Provider value={userData}>
        {children}
      </AuthContext.Provider>
    </div>
  )
}
export default AuthProvider;

