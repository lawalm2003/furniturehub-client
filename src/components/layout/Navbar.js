import React, { Fragment, useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../../assets/styles/index.css'
import logo from '../../assets/images/logo.png'

const Navbar = ({userData, setUserData}) => {
  const [lastScrollTop, setLastScrollTop] = useState(0);
  const [navbarVisible, setNavbarVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

      // Show navbar when scrolling up, hide it when scrolling down
      if (scrollTop > lastScrollTop) {
        setNavbarVisible(false); // Hide navbar on scroll down
      } else {
        setNavbarVisible(true);  // Show navbar on scroll up
      }

      // Update the lastScrollTop state with the current scroll position
      setLastScrollTop(scrollTop);
    };

    window.addEventListener('scroll', handleScroll);

    // Cleanup the event listener on component unmount
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [lastScrollTop]);

  const logout = () => {
    localStorage.removeItem('token') // Clear the token
    setUserData(null) // Set user data to null
  }

  const showSideBar = () => {
    const sidebar = document.querySelector('.sidebar')
    const overlay = document.querySelector('.overlay')

    sidebar.style.right = '0'
    overlay.style.display = 'block'
  }

  const closeSideBar = () => {
    const sidebar = document.querySelector('.sidebar')
    const overlay = document.querySelector('.overlay')

    sidebar.style.right = '-100%'
    overlay.style.display = 'none'
  }

  const guest = (
    <Fragment>
      <Link onClick={closeSideBar} className='nav-link login' to={'/login'}>Login</Link>
    </Fragment>
  )

  const auth = (
    <Fragment>
      <Link onClick={closeSideBar} to={'/cart'}><i className="fa-solid fa-cart-shopping cart"></i></Link> 
    </Fragment>
  )

  return (
    <nav className={`navbar nav_bar bg-white w-100 m5 ${navbarVisible ? '' : 'navbar-hidden'}`}>
      <div onClick={closeSideBar} className="overlay"></div>
      <div className=" sidebar">
        <ul className=' navbar-nav'>
          <li>
            <i onClick={closeSideBar} className="fa-solid fa-x menu_btn sidebar_link mb-3"></i>
          </li>
          <li className='nav-item'>
            <Link onClick={closeSideBar} className='nav-link sidebar_link' to={'/'}>Home</Link>
          </li>

          <li className='nav-item'>
            <Link onClick={closeSideBar}  className='nav-link sidebar_link' to={'/shop'}>Shop</Link>
          </li>

          <li className='nav-item'>
            <Link onClick={closeSideBar} className='nav-link sidebar_link' to={'/'}>Contact</Link>
          </li>

          <li className='nav-item'>
            <Link onClick={closeSideBar} className='nav-link sidebar_link' to={'/'}>About</Link>
          </li>
          <li className='nav-item mt-2'>
            <div className='sidebar_cart'>
              {(userData) ? auth : guest}
            </div>
          </li>
        </ul>
      </div>

      <div className="container">
        <div >
          <Link to={'/'} className='logo'>
            <img src={logo} alt='' className='logo_img'/>
            <h1 className='logo_text ms-2'>
              FURNITURE HUB
            </h1>
          </Link>
        </div>
        
        <ul className='nav hideOnMobile'>
          <li className='nav-item'>
            <Link className='nav-link nav_list' to={'/'}>Home</Link>
          </li>

          <li className='nav-item'>
            <Link className='nav-link nav_list' to={'/shop'}>Shop</Link>
          </li>

          <li className='nav-item'>
            <Link className='nav-link nav_list' to={'/'}>Contact</Link>
          </li>

          <li className='nav-item'>
            <Link className='nav-link nav_list' to={'/'}>About</Link>
          </li>
        </ul>

        <div className='hideOnMobile'>
          {(userData) ? auth : guest}
        </div>
        <i onClick={showSideBar} className="fa-solid fa-bars menu_btn"></i>
      </div>
    </nav>
  )
}

export default Navbar
