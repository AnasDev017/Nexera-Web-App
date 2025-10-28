import React from 'react'
import { Route, Routes } from 'react-router'
import HomePage from '../Pages/HomePage'
import StartScreen from '../components/StartScreen'
import {auth,onAuthStateChanged } from "../Config/firebaseConfig"
import LoginPage from '../Pages/LoginPage'
import SignUpPage from '../Pages/SignUpPage'
import { useState } from 'react'
function Router() {
  const [IsUser, setIsUser] = useState(false)
  onAuthStateChanged(auth, (user) => {
    if (user) {
      const uid = user.uid;
      console.log( uid + " Logined");
      setIsUser(true)
    } else {
      console.log("Not Logined")
      setIsUser(false)
    }});
  return (
    <Routes>
          <Route path='/' element={<StartScreen/>}/>
        <Route path='/home' element={<HomePage/>}/>
        <Route path='/login' element={<LoginPage/>}/>
        <Route path='/signup' element={<SignUpPage/>}/>
        {/* <Route path='/signup' element={IsUser ? <ProfilePage/> : <SignUp/>} />
        <Route path='/login' element={IsUser ? <ProfilePage/> :<Login/>} /> */}
    </Routes>
  )
}

export default Router