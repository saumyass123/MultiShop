import React from 'react'
import Navbar from './components/Navbar'
import { Routes, Route } from 'react-router-dom'
import Layout from './Layout'
import Home from './pages/Home'
import Shop from './pages/Shop'
import ShoppingCart from './pages/ShoppingCart'
import Contact from './pages/Contact'
import Cart from './pages/Cart'

function App() {
  return (
    
  <Routes>
    <Route path='/' element={<Layout/>} >
      <Route index element={<Home/>} />
      <Route path='shop' element={<Shop/>}/>
      <Route path='shoppingCart' element={<ShoppingCart/>} />
      <Route path='contact' element={<Contact/>} />
      <Route path = "cart" element={<Cart/>} />
    </Route>
  </Routes>
   
  )
}

export default App
