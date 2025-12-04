import { useState } from 'react'
import { BrowserRouter, Route, Routes } from "react-router-dom"
import Login from './Login'
import Register from './Register'
import Prueba from './Prueba'
function App() {

  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Register></Register>}></Route>
      <Route path='/Login' element={<Login></Login>}></Route>
      <Route path='/Prueba' element={<Prueba></Prueba>}></Route>
    </Routes>
    </BrowserRouter>
  )
}

export default App
