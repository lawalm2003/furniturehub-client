import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from './components/layout/Navbar';
import Register from './components/auth/Register';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Product from './components/product/Product';
import Login from './components/auth/Login';
import setAuthToken from './utils/SetAuthToken';
import loadUser from './utils/loadUser';
import Cart from './pages/Cart';
import Footer from './components/Footer';
import ShopNav from './components/layout/ShopNav';
import FurnitureCategory from './components/FurnitureCategory';


if (localStorage.token) {
  setAuthToken(localStorage.token)
}

function Layout({userData, setUserData, searchQuery, setSearchQuery}) {
  const location = useLocation(); // Get the current route path

  // Check if the current route matches the register or login path
  const showNavbar = !(location.pathname === '/register' || location.pathname === '/login');

  return (
    <div className='app-container'>
      {showNavbar && <Navbar userData={userData} setUserData={setUserData}/>}
      {location.pathname.startsWith('/shop') && <ShopNav setSearchQuery={setSearchQuery}/>}

      <div className='content-container'>
        <Routes>
          <Route path='/' element={<Home userData={userData} />} />
          <Route path='/shop/*' element={<Shop searchQuery={searchQuery} />}/>
          <Route path="/product/:id" element={<Product />} />
          <Route path='/register' element={<Register />} />
          <Route path='/login' element={<Login />} />
          <Route path='/cart' element={<Cart />} />
        </Routes>
      </div>
      {showNavbar && <Footer/>}
    </div>
  );
}

function App() {
  const [userData, setUserData] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    const fetchUser = async () => {
      const user = await loadUser()
      setUserData(user)
    }
    fetchUser()
  },[])

  return (
    <Router>
      <Layout userData={userData} setUserData={setUserData} searchQuery={searchQuery} setSearchQuery={setSearchQuery}/>
    </Router>
  );
}

export default App;
