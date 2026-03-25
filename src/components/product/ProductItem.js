import React from 'react'
import { Link } from 'react-router-dom'

function ProductItem({product}) {
  return (
    <div className='card mt-4 product_card' >
      <Link to={`/product/${product._id}`} style={{textDecoration: 'none' }}>
        <div className="card-body d-flex flex-column justify-content-between">
          <div style={{overflow: 'hidden', width: '100%'}}>
            <img src={product.imageUrl} alt={product.name} className='img-fluid product_img'/>
          </div>
          <p className="product_name mb-2 mt-2">
              {product.name}
          </p>
          <p className="product_price">
            ₦{product.price}
          </p>
        </div>
      </Link>
    </div>
  )
}

export default ProductItem
