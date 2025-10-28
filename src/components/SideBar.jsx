import { CgLogOut } from "react-icons/cg";
import { TiHomeOutline } from "react-icons/ti";
import React from 'react'
import { IoSearch } from "react-icons/io5";
import '../app.css'
import { BsChat } from "react-icons/bs";
import { FiUser } from "react-icons/fi";
import { IoSettingsOutline } from "react-icons/io5";
import { IoChatbubbleOutline } from "react-icons/io5";

function SideBAr() {
  return (
    <div className="main">
      <h1>Nexera</h1>
      <div className="opts">
        <h3><TiHomeOutline /> Home</h3>
        <h3><IoSearch />Search</h3>
        <h3><IoChatbubbleOutline />Masseges</h3>
        <h3><FiUser />Profile</h3>
        <h3><IoSettingsOutline />Setting</h3>
      </div>
      <div className="app-abt">
        <h5><CgLogOut />Logout</h5>
        <h2>Devlop By AniT</h2>
        <h2>Version - 1.0.1</h2>
      </div>
    </div>
  )
}

export default SideBAr