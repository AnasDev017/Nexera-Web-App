import React from 'react'
import { Route, Routes } from 'react-router'
import HomePage from '../Pages/HomePage'
import StartScreen from '../components/StartScreen'

function Router() {
  return (
    <Routes>
          <Route path='/' element={<StartScreen/>}/>
        <Route path='/home' element={<HomePage/>}/>
    </Routes>
  )
}

export default Router