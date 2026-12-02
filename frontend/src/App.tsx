import { useState } from 'react'
import Locations from './pages/Locations'
import Home from './pages/Home'
import Book from './pages/Book'
import ProtectedRoutes from './pages/ProtectedRoutes'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthProvider';

function App() {

  return (
    <BrowserRouter>
    <AuthProvider>
    <Routes>
    <Route path="/"element={<Home />}/>
    <Route element={<ProtectedRoutes/>}>
      <Route path="/locations"element={<Locations />}/>
      <Route path="/book"element={<Book />}/>
    </Route>
    </Routes>
    </AuthProvider>
    </BrowserRouter>
  )
}

export default App
