import React from 'react';
import ProductItem from './ProductItem';
import Loader from '../layout/Loader'

function Product({ products, loading, error }) {
  if (loading) return <Loader/>;  // Handle loading state
  if (error) return <h2>{error}</h2>;        // Handle error state

  return (
    <div className='row'>
      {products.length > 0 ? (products.map(product => (
        <div className="col-4 col-md-3 " key={product._id}>
          <ProductItem product={product} />
        </div>
      ))) : (<p>No product Found! </p>)}
    </div>
  );
}

export default Product;
