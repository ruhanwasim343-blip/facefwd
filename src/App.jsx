import React from 'react'
import './App.css'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/home'
import AboutUs from './pages/about-us'
import Talent from './pages/talent'
function App() {
    return (
        <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/about-us' element={<AboutUs />} />
            <Route path='/talent' element={<Talent />} />
            
        </Routes>
    )
}

export default App