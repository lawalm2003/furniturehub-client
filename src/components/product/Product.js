import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import Loader from '../layout/Loader';
import '../../assets/styles/productDetail.css'

const Product = () => {
  const { id } = useParams(); // Get the product ID from the URL
  const [product, setProduct] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1)
  const [order, setOrder] = useState({
    orderItems: [],
    totalPrice: null,
})

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/products/${id}`);
        setProduct(response.data);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch product');
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleDecrement = () => {
    setQuantity((prevQuantity) => Math.max(1, prevQuantity - 1));
  };

  // Handle quantity increment
  const handleIncrement = () => {
    setQuantity((prevQuantity) => Math.min(10, prevQuantity + 1));
  };

  const addToCart = async () => {
    const orderData = {
      orderItems: [
        {
          name: product.name,
          qty: quantity,
          price: product.price,
          imageUrl: product.imageUrl,
          productId: product._id, 
          category: product.category,
          countInStock: product.countInStock
        }
      ],
       // Calculate the total price
    };

    const config = {
      headers: {
        'Content-Type': 'application/json' 
      }
    }

    try {
      const response = await axios.post('http://localhost:5000/api/orders', orderData, config)
      console.log('Order created:', response.data);

    } catch (err) {
      console.error('Error adding to cart:', err.response.data);
    }
  }

  if (loading) return <Loader />;
  if (error) return <p>{error}</p>;

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-md-6 detail_img mb-4 d-flex justify-content-center">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="img-fluid"
          />
        </div>
        <div className="col-md-6 details_text">
          <h1>{product.name}</h1>
          <h2>₦{product.price}</h2>          
          <p className='category'>Category 
            <span className='ms-2'>
              : {product.category ==='66dab7bed513542175c3f4c6' ?'Home Furniture': 'Office Furniture'}
            </span>
          </p>

          <p className='availability mb-4'>Availability 
            <span className='ms-2'>
              : {product.countInStock > 0 ? 'In Stock': <span style={{color: 'red'}}>Out of Stock</span>}
            </span>
          </p>

          <div className='divider mb-4'/>

          <p>{product.description}</p>

          <div className="product_qty d-flex mt-5">
            <button onClick={handleDecrement}><i className="fa-solid fa-plus"></i></button>
            <p>{quantity}</p>
            <button onClick={handleIncrement}><i className="fa-solid fa-minus"></i></button>
          </div>

          <button onClick={addToCart} className='addtocart'>ADD TO CART</button>
        </div>
      </div>
    </div>
  );
};

export default Product;
