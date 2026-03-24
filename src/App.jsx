import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Signup from './Authentication/Signup'
import Login from './Authentication/Login'
import Home from './Components/Home'
import Product from './Components/Product'
import ProductDetails from './Components/ProductDetails'
import Cart from './Components/Cart'
import CheckoutPage from './Components/CheckoutPage'

function App() {
  
  return (
    <>
     <BrowserRouter>
     <Routes>
      <Route path="/" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route path="/home" element={<Home />}>
            <Route path="products" element={<Product />} >
            <Route path="product-details/:id" element={<ProductDetails />} />
</Route>    
            <Route path="cart" element={<Cart />} />
            <Route path="checkout" element={<CheckoutPage />} />
          </Route>

    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App

