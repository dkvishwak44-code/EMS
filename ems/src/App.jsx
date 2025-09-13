 import React, { useContext, useEffect, useState } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { AuthContext} from './context/AuthProvider'
 const App = () => {

  const [user, setUser] = useState(null);
  const [loggedInUserData, setLoggedInUserData] = useState(null)
  const AuthData = useContext(AuthContext);

 useEffect(()=>{
   const loggedInUser = localStorage.getItem('loggedInUser');
  if(loggedInUser){
     const userData = JSON.parse(loggedInUser);
     setUser(userData.role);
     setLoggedInUserData(userData.data);
    
  }
   
 },[]);
 

// handle login data
  const handleLogin =(Email,password)=>{
    if(Email === "admin@example.com" && password === '12345678'){
       setUser('admin');
       localStorage.setItem('loggedInUser',JSON.stringify({role:"admin"}))
    }else if(AuthData){
     const employee = AuthData.employees.find((e)=>e.email == Email && e.password == password)
     if(employee){
      setUser('user')
      localStorage.setItem('loggedInUser',JSON.stringify({role:"employee",data:employee}))
      setLoggedInUserData(employee);
     }else{
     alert('invalide email or password');
    }
    }else{
       alert('invalide email or password');
    }
  }


   return (
     <>
       {!user ? < Login handleLogin={handleLogin}/> : ''}
       {user === 'admin' ? <AdminDashboard setUser={setUser}/> : ( user === 'user' ? <EmployeeDashboard data={loggedInUserData} setUser={setUser}/> : null)}
     </>
   )
 }
 
 export default App
 