import React from 'react'
import './App.css'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/home'
import AboutUs from './pages/about-us'
import Dropdown from './components/Dropdown'
function App() {
    return (
        <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/about-us' element={<AboutUs />} />
            <Route path='/Dropdown' element={<Dropdown />} />
            
        </Routes>
    )
}

export default App