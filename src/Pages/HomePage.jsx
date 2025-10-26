import React from 'react'
import '../App.css'
import SideBar from '../components/SideBAr'
import ShowFeed from '../components/ShowFeed'
import ChatArea from '../components/ChatArea'
// import SideBar from '../components/SideBar'
function HomePage() {

    
  return (       
<>

<div class="parent">
    <div class="div1"><SideBar/></div>
    <div class="div2"><ShowFeed/></div>
    <div class="div3"><ChatArea/></div>
    
</div>
    
</>
  )
}

export default HomePage