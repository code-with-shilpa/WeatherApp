import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import WeatherApp from './pages/WeatherApp'

const App = () => {
  return (
   <BrowserRouter>
   <Routes>
    <Route path='/' element={<WeatherApp/>}/>
   </Routes>
   </BrowserRouter>
  )
}

export default App