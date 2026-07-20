import React from 'react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios.js';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  const loadProducts = async () => {
    const res = await api.get(`/products?search=${search}&category=${category}`);
    setProducts(res.data);

  }
  useEffect(() => {
    loadProducts();
  }, [search, category]);

  const addToCart = async (productId) => {
    const userId = localStorage.getItem("userId");
    if (!userId) {
      alert("Please log in to add items in your cart.");
      return;
    }
    const res = await api.post(`/cart/add`, { userId, productId });

    const total = res.data.cart.items.reduce(
      (sum, item) => sum + item.productId.price * item.quantity,
      0
    );
    localStorage.setItem("cartCount", total);
    window.dispatchEvent(new Event("cartUpdated"));
  }
  return (
    <>
      <div className='p-6'>
        {/* Search*/}
        <div className='mb-4 flex gap-3'>
          <input
            type='text'
            placeholder='Search Products.. '
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className='border px-3 py-2 rounded w-1/2'
          />
          {/* category*/}
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className='border px-3 py-2 rounded'
          >
            <option value="">All Categories</option>
            <option value="Mobile">Mobile</option>
            <option value="Phone">Phone</option>

          </select>
        </div>
        {/* Products grid*/}
        <div className='grid grid-cols-2 md:grid-cols-4 gap-5'>
          {products.map((product) => (
            <Link
              key={product._id}
              to={`/product/${product._id}`}
              className='border p-3 rounded shadow hover:shadow-lg transition'
            >
              < img
                src={product.image}
                alt={product.title}
                className='w-full h-40 object-contain bg-white rounded'
                
              />

              <h2 className='mt-2 font-semibold text-lg'>{product.title}</h2>
              <p className='text-gray-600'>{product.price}</p>
                <button onClick={(e) => addToCart(product._id)} className='mt-2 w-full bg-blue-500 text-white px-3 py-2 rounded hover:bg-blue-200'>Add to cart</button>

            </Link>

          ))}
        </div>
      </div>
    </>
  )
}

export default Home
