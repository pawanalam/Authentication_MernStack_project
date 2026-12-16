import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import './App.css'
import { useEffect } from 'react'
import Home from './componenet/pages/Home'
import Login from './componenet/pages/Login'
import Register from './componenet/pages/Register'

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path={"/"} element={<Register />} />
          <Route path={"/login"} element={<Login />} />
          <Route path={"/home"} element={<Home />} />
        </Routes>
      </BrowserRouter>

    </>
  )
}

export default App
