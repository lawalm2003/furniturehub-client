import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../../assets/styles/shop.css';

const ShopNav = ({ setSearchQuery }) => {

    const [text, setText] = useState('')

  const handleSearchInput = (e) => {
    setText(e.target.value)
  };

  const searchProduct = () => {
    setSearchQuery(text)
    setText('')
  }

  return (
    <nav className='shopNav pt-5 d-flex justify-content-between container'>
      <ul className='d-flex'>
        <li>
          <Link to='/shop/66dab7bed513542175c3f4c6' className='me-3 underline-link'>Home </Link>
        </li>
        <li>
          <Link to='/shop/66dabc0f4e415fb90356914b' className='me-3 underline-link'>Office</Link>
        </li>
      </ul>
      <div className="shop_search d-flex align-content-center">
        <input type="text" placeholder='Search product' value={text} onChange={handleSearchInput} />
        <button onClick={searchProduct} className='shopnav_btn'><i className="fa-solid fa-magnifying-glass ps-2"></i></button>
      </div>
    </nav>
  );
};

export default ShopNav;
