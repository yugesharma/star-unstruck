import { useState } from 'react'
import Locations from './pages/Locations'
import Login from './pages/Login'
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {

  return (
    <BrowserRouter>
    <Routes>
    <Route path="/locations"element={<Locations />}/>
    <Route path="/login"element={<Login />}/>
    </Routes>
    </BrowserRouter>
  )
}

export default App
