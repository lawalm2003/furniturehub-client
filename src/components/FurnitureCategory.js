import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Products from './product/Products'

const FurnitureCategory = ({searchQuery}) => {
  const { category } = useParams();  // Get category from the URL
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [products, setProducts] = useState([])
  const [filteredProducts, setFilteredProducts] = useState([]);

  const fetchProducts = async () => {
    try {
      // Map category to actual category_id
  

      const response = await axios.get(`http://localhost:5000/api/products/category/${category}`)
      setProducts(response.data)
      setFilteredProducts(response.data)
      setLoading(false)
      console.log(response.data);
      
    } catch (error) {
      setError('Failed to fetch products');
      setLoading(false)
      console.log(error);
    }
  }

  // Filter products whenever searchQuery or products change
  useEffect(() => {
    if (searchQuery === '') {
      setFilteredProducts(products); // Reset to all products when search query is empty
    } else {
      const filtered = products.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredProducts(filtered);
    }
  }, [searchQuery, products]);

  useEffect(() => {
    console.log(category);
    
    fetchProducts()
  }, [category]) // Refetch when category changes

  return (
    <div>
      <Products products={filteredProducts} loading={loading} error={error} />
    </div>
  )
}

export default FurnitureCategory
