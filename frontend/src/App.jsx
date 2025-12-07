import Navbar from './Components/Navbar/Navbar'
import { Route,Routes } from 'react-router-dom'
import Home from './Pages/Home/Home'
import Cart from './Pages/Cart/Cart'
import PlaceOrder from './Pages/PlaceOrder/PlaceOrder'
import Footer from './Components/Footer/Footer'
import { useState } from 'react'
import LoginPopup from './Components/LoginPopup/LoginPopup'
import Verify from './Pages/Verify/Verify'
import MyOrders from './Pages/MyOrders/MyOrders'
import Trap404 from './Pages/Trap404/Trap404';


const App = () => {

  const [showLogin,setShowLogin]= useState(false)
  return (
    <>
    {showLogin?<LoginPopup setShowLogin={setShowLogin} />:<></>}
    <div className='app'>
      <Navbar setShowLogin={setShowLogin} />
      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/cart' element={<Cart/>}/>
        <Route path='/order' element={<PlaceOrder/>}/>
        <Route path='/verify' element={<Verify/>}/>
        <Route path='/myorders' element={<MyOrders/>}/>
        <Route path='/login' element={<LoginPopup/>}/>
        {/* <Route path='/reviews' element={<Reviews/>}/> */}
        {/* Trap URLs */}
        <Route path='/settings' element={<Trap404 />} />
        <Route path='/config' element={<Trap404 />} />
        <Route path='/dashboard' element={<Trap404 />} />
        {/* Fallback 404 */}
        <Route path='*' element={<div>404 - Page Not Found</div>} />
      </Routes>
    </div>
    <Footer/>
    </>
  )
}

export default App
