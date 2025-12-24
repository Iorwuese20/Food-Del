import './Navbar/Navbar.css';
import React, { useState } from 'react';
// import searchicon from '../../src/assets/searchicon.png'
// import basket from '../../src/assets/basket.png'
import icon from '../../src/assets/icon.png'


const Navbar = () => {

  const [menu, setMenu] = useState("");

  return(
    <div className="navbar">
      <img src={icon} alt="" className="logo"/>
      <ul className='navbar-menu'>
        <li onClick={()=>setMenu("home")} className={menu==="home"?"active":""}>Home</li>
        <li onClick={()=>setMenu("menu")} className={menu==="menu"?"active":""}>Menu</li>
        <li onClick={()=>setMenu("mobile-app")} className={menu==="mobile-app"?"active":""}>Mobile-app</li>
        <li onClick={()=>setMenu("contact us")} className={menu==="contact us"?"active":""}>Contact us</li>
      </ul>
      <div className="navbar-right">
        {/* <img src={searchicon} alt="Search Icon"/> */}
      </div>
      <div className="navbar-search-icon">
        {/* <img src={basket} alt="Basket Icon"/> */}
         {/* <div className="dot">

         </div> */}
      </div>
      <button>Sign In</button>
     
    </div>
  )
 
}


export default Navbar
