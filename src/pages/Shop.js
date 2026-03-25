import React from 'react';
import { Routes, Route } from 'react-router-dom';
import FurnitureCategory from '../components/FurnitureCategory';

const Shop = ({ searchQuery }) => {
  return (
    <div className='container mb-5'>
      <Routes>
        <Route path=':category' element={<FurnitureCategory searchQuery={searchQuery} />} />
      </Routes>
    </div>
  );
};

export default Shop;
