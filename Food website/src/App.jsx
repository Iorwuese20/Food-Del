import React from 'react'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home/Home'
import Cart from './pages/Cart/Cart'
import Placeorder from './pages/Place order/Placeorder'
import Exploremenu from './components/Explore Menu/Exploremenu'
import Header from './components/Header/Header'

const App = () => {
  return (
    <div className='app'>
      <Navbar />
       <Header/>
      <Exploremenu/>
      <Cart/>
      <Placeorder /> 
      <Routes>
        {/* <Route path='/' element={<Home/>} /> */}
        <Route path='cart' element={<Cart/>} />
        <Route path='order' element={<Placeorder />} />
        <Route path='header' element={<Header/>} />
      </Routes>
    </div>
  )
}

export default App
