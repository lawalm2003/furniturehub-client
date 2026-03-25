import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Loader from '../components/layout/Loader'
import CartItem from '../components/CartItem'
import { Link } from 'react-router-dom'

const Cart = () => {
  const [loading, setLoading] = useState(true)
  const [cartItems, setCartItems] = useState([])

  const deliveryFee = 5000

  useEffect( () => {
    const fetchCartItem = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/orders/myorders')
        setCartItems(response.data)
        setLoading(false)
        console.log('Cart item successfully retrieved: ', response.data);
        
      } catch (err) {
        console.log(err.message)
        setLoading(false);
      }
    }

    fetchCartItem()
  },[])

  // Modify removeProduct to remove a specific order item
  const removeProduct = async (cartItemId, orderItemId) => {
    try {
      const response = await axios.put(`http://localhost:5000/api/orders/${cartItemId}/remove-item`, { orderItemId });

      // Update the cart items and total price after deletion
      const updatedCartItems = cartItems.map(cartItem => {
        if (cartItem._id === cartItemId) {
          return {
            ...cartItem,
            orderItems: cartItem.orderItems.filter(item => item._id !== orderItemId),
            totalPrice: response.data.totalPrice, // Update the total price from the backend response
          };
        }
        return cartItem;
      });

      setCartItems(updatedCartItems);
      console.log('Product deleted:', response.data);
    } catch (err) {
      console.log('Error deleting product:', err.message);
    }
  };

  // Calculate the total price of all cart items
  const calculateItemTotal = () => {
    return cartItems.reduce((acc, item) => acc + item.totalPrice, 0);
  };

  const calculateSubTOtal = () => {
    return calculateItemTotal() + deliveryFee
  }
  
  const getTotalItemsInCart = () => {
    return cartItems.reduce((acc, cartItem) => acc + cartItem.orderItems.length, 0);
  };

  // Check if there are any items in the cart (orderItems)
  const hasItemsInCart = cartItems.some(cartItem => cartItem.orderItems.length > 0);

  if (loading) return <Loader/>;

  return (
    <div className='container '>
      <div className="row">
        <div className="col-md-8">
          {hasItemsInCart > 0 ? (cartItems.map(item => (
            <div key={item._id}>
              <CartItem cartItem={item} removeProduct={removeProduct}/>
            </div>
          ))) : 
          (
            <div className='d-flex  justify-content-center align-content-center w-100 pt-5' style={{textAlign: 'center'}}>
              <div>
                <img src="https://www.jumia.com.ng/assets_he/images/cart.668e6453.svg" alt="" style={{width: '100px'}}/>
                <p>Your cart is empty!</p>
                <span>Browse our categories and discover our best deals!</span> <br />
                <Link to={'/'}>Start shopping</Link>
              </div>
            </div>
          )}
        </div>
        
        {hasItemsInCart && (
          <div className="col-md-4">
            <div className="card p-3 cart_checkout">
              <p className='cart_summary pb-3'>cart summary</p>

              <div className=" d-flex justify-content-between">
                <span>Items Total({getTotalItemsInCart()})</span>
                <p className='price'>₦{calculateItemTotal()}</p>
              </div>

              <div className="delivery_fee d-flex justify-content-between">
                <span>Delivery Fee</span>
                <p className='price'>₦{deliveryFee}</p>
              </div>
              <div className="sub_total d-flex justify-content-between">
                <span>Subtotal</span>
                <p className='price'>₦{calculateSubTOtal()}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Cart
