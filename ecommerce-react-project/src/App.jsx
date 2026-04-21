import React, { useState } from 'react'
import Header from './Components/Header'
import { Routes,Route, } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Product from './pages/Product'
import Contact from './Pages/Contact'

import Footer from './Components/Footer'
import Signin from './pages/Signin' 
import Register from './pages/Register'
import Wishlist from './pages/Wishlist'
import Cart from './pages/Cart'
import Productdetail from './pages/Productdetails'

import products from './data.js/products'

const App = () => {
 

  const [cart, setcart] = useState([]);
  const [wishlist, setwishlist] = useState([]);

  const addTocart =(product)=>{

    const exist = cart.find(item => item.id === product.id)
    if (exist){
      setcart(cart.map(item => item.id === product.id ?{
        ...item, qty: item.qty+1
      }
      :item
    ))
    }else{
      setcart([...cart,{...product,qty:1} ]);
    }

    // setcart([...cart,product]);
    
  }


  const increaseQty = (id)=>{
    setcart(cart.map(product =>product.id ===id ?{...product,qty:product.qty+1}:product))
  }

  const decreaseQty = (id)=>{
    setcart(cart.map(product => product.id === id && product.qty >1 ?{...product,qty:product.qty-1}
      :product
     ))
  }
 const addToWishlist =(product)=>{
  setwishlist([...wishlist,product])
 }

   
  return (
    <div>
      <Header cartCount={cart.length} wishCount={wishlist.length} />
      <Routes>
        <Route path='/' element={<Home addTocart={addTocart} setcart={setcart}
               addToWishlist={addToWishlist}
               setwishlist={setwishlist}
               products={products}/>}>

         </Route>
        <Route path='/About' element={<About/>}></Route>
        <Route path='Contact' element={<Contact/>}></Route>
        <Route path='/Product' element={<Product addTocart={addTocart} 
        setcart={setcart}
        addToWishlist={addToWishlist}
        setwishlist={setwishlist}
        products={products}
        />}></Route>
      
        <Route path='/SignIn' element={<Signin/>}></Route>
        <Route  path='/Register' element={<Register/>}></Route>
        <Route  path='/Cart' element={<Cart cart={cart} setcart={setcart} increaseQty={increaseQty} decreaseQty={decreaseQty}/>}></Route>
        <Route  path='/Wishlist' element={<Wishlist wishlist={wishlist} 
        setwishlist={setwishlist}
         cart={cart}
          setcart={setcart}
           addTocart={addTocart}  />}></Route>
           <Route path='/product/:id'element={<Productdetail 
           cart={cart} setcart={setcart} products={products} />
           } ></Route>
           
       
    
      </Routes>
      <Footer/>
    </div>
  )
}

export default App