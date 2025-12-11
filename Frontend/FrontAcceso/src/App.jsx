import { useState } from 'react'
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom"
import Login from './Login'
import Register from './Register'
import Prueba from './Prueba'
import Navegacion from './Navbar'
import { AuthPro, useAuth } from './context/AuthContext'

function App() {

  return (
    <AuthPro>
      <BrowserRouter>
      <Navegacion></Navegacion>
      <Routes>
        <Route path='/' element={<Register></Register>}></Route>
        <Route path='/Login' element={<Login></Login>}></Route>
        <Route path='/Prueba' element={<RequiredAuth><Prueba></Prueba></RequiredAuth>}></Route>
      </Routes>
      </BrowserRouter>
    </AuthPro>
  )
}

export default App
//componente interno
function RequiredAuth({children}){
  const {token}=useAuth();
  if(!token){
    return <Navigate to ="/Login">  </Navigate>
  }
  return children
}