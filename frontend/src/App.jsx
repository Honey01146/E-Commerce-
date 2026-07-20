import React from 'react'
import {BrowserRouter as Router, Routes, Route} from  'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import ProductDetails from './pages/ProductDetails'
import AddProduct from './admin/AddProduct';
import EditProduct from './admin/EditProduct';
import ProductList from './admin/ProductList';
import Navbar from './components/Navbar';
import Cart from './pages/Cart.jsx';
import CheckoutAddress from './pages/CheckoutAddress.jsx'
import Checkout from './pages/Checkout.jsx'

const App = () => {
  return (
   <>
   <Router>
    <Navbar />
    <Routes>
      <Route path='/' element= {<Home />}/>
      <Route path='/login' element= {<Login />}/>
      <Route path='/signup' element= {<Signup />}/>
      <Route path='/product/:id' element= {<ProductDetails />}/>
      
      <Route path='/admin/products' element={<ProductList />}/>
      <Route path='/admin/products/add' element={<AddProduct />}/>
      <Route path='/admin/products/edit/:id' element={<EditProduct />}/>
      <Route path= '/checkout-address' element={<CheckoutAddress />}/>
      <Route path='/checkout' element={ <Checkout />}/>
    </Routes>
   </Router>
   
   </>
  )
}

export default App
