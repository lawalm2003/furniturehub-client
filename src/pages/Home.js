import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Products from '../components/product/Products';
import Carousel from '../components/layout/Carousel';
import Search from '../components/product/Search';
import Features from '../components/Features';

const Home = ({userData}) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1); // Current page
  const [limit] = useState(8); // Number of products per page
  const [totalProducts, setTotalProducts] = useState(0); // Total number of products

  // Fetch paginated products
  const fetchProducts = async (page, limit) => {
    setLoading(true);
    try {
      const response = await axios.get(`http://localhost:5000/api/products?page=${page}&limit=${limit}`);
      const { results, totalDocuments } = response.data;

      // Update state: Append new products if it's not the first page, otherwise reset
      setProducts(prevProducts => (page === 1 ? results : [...prevProducts, ...results]));
      setTotalProducts(totalDocuments); // Set the total number of products
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch products');
      setLoading(false);
    }
  };

  // Initial load and page change
  useEffect(() => {
    fetchProducts(page, limit);
  }, [page, limit]);

  // Search products
  const searchProducts = (text) => {
    if (text === '') {
      // Reset to all products when the search is cleared
      fetchProducts(1, limit);
      setPage(1);
    } else {
      const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(text.toLowerCase())
      );
      setProducts(filteredProducts);
    }
  };

  // Load more products (only if there are more products to load)
  const loadMore = () => {
    if (products.length < totalProducts) {
      setPage(prevPage => prevPage + 1); // Increment page number
    }
  };

  return (
    <div>
      <Carousel />
      <div className="container">
        <Search searchProducts={searchProducts} />
        <Products products={products} loading={loading} error={error} />

        {products.length < totalProducts && !loading && (
          <div className='d-flex justify-content-center align-content-center mt-4'>
            <button onClick={loadMore} className="loadmore_btn">
              Load More
            </button>
          </div>
        )}
      </div>
      <Features/>
    </div>
  );
};

export default Home;
