import React from 'react'
import '../assets/styles/cart.css'
import { Link } from 'react-router-dom'
const CartItem = ({cartItem, removeProduct}) => {
  return (
    <div>
        {cartItem.orderItems.map((item, index) => (
            
            <div key={index} className='d-block card mb-4 p-3'>
                <Link to={`/product/${item.productId}`} style={{textDecoration: 'none'}}>
                    <div className="d-flex justify-content-between">
                        <div className='d-flex'>
                            <div className="cartProductImg me-3">
                                <img src={item.imageUrl} alt="" className='img-fluid' />
                            </div>
                            <div className="cartProductInfo">
                                <h3>{item.name}</h3>
                                <p className='category mb-1'><span>Category:</span>{item.category === '66dab7bed513542175c3f4c6' ? 'Home furniture' : 'Office furnture'}</p>
                                <p className='count'>{item.countInStock > 0 ? 'In stock' : <span>Out of stock</span>}</p>
                            </div>
                        </div>
                        <div className="cartProductPrice">
                            <p>₦{item.price}</p>
                        </div>
                    </div>
                </Link>
                <div className=" d-flex justify-content-between">
                    <button onClick={() => removeProduct(cartItem._id, item._id)} className='cart_remove_btn'>
                        <i className="fa-solid fa-trash me-2"/>Remove
                    </button>
                    <p className='cart_product_qty'>Quantity: <span>{item.qty}</span></p>
                </div>
            </div>
            
        ))}
    </div>
  )
}

export default CartItem
