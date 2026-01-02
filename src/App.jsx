import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/home/Home'
import Voluntario from './pages/voluntario/Voluntario'
import Header from './components/header/Header'
import Footer from './components/footer/Footer'
import './globalStyler.scss'

export default function App() {
  return (
    <>
      <BrowserRouter>
      <Header/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/voluntario' element={<Voluntario/>}/>
      </Routes>
      <Footer/>
      </BrowserRouter>
    </>
  )
}
