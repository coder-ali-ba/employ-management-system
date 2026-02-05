import React from 'react'
import Login from './components/Auth/Login'
import "./App.css"
import EmployDashboard from './components/dashboard/EmployDashboard'
import AdminDashboard from './components/dashboard/AdminDashboard'
import SignUp from './components/Auth/SignUp'
import { Route, Routes } from 'react-router-dom'

function App() {
  return (
    <>
      {/* <SignUp /> */}
     {/* <Login /> */}
     {/* <EmployDashboard /> */}
     {/* <AdminDashboard /> */}
     <Routes>
       <Route path="/" element={<Login />}></Route>
       <Route path='/signup' element={<SignUp />}/>
       <Route path='/employeedashboard' element={<EmployDashboard />}></Route>
       <Route path='/admindashboard' element={<AdminDashboard />}></Route>
     </Routes>
    </>
  )
}

export default App
