import React, { useState } from 'react'

const Wishlist = ({ wishlist, setwishlist, addTocart }) => {
  const removeFromWishlist = (id) => {
    const updatewishlist = wishlist.filter((product) => product.id !== id);
    setwishlist(updatewishlist)
  }





  return (
    <div >
      <h2 className='text-2xl align-middle flex justify-center pt-8' >  Wishlist</h2>
      {wishlist.length === 0 ? (
        <>
          <div className='text-3xl align-center flex justify-center   w-full pt-40 '> <p > Your Wishlist  is Empty</p></div>

        </>
      ) : (
        wishlist.map((product) => (
          <div key={product.id}
            className='p-2 mt-2 flex text-xl border border-gray-400 rounded-2xl lg:ml-40 md:ml-20 sm:ml-10 lg:mr-40 md:mr-20 sm:mr-10 shadow-lg shadow-blue-200 bg-gray-100 mb-5'>
            <div>
              <img src={product.img} alt="" className='w-30  h-29 mt-5 ml-10' />
            </div>
            <div className='ml-20'>
              <p className='font-semibold text-[15px]'>{product.name}</p>
           
              <p className='text-[14px] mt-1 '>{product.discription}</p>
                 <p className='text-[13px] mt-1 font-bold'>₹{product.price}</p>
              
                <button onClick={() => removeFromWishlist(product.id)} className="text-xl text-red-700  "> <i class="fa-solid fa-heart"></i></button> 

                <button type="button" onClick={() => { ; addTocart(product) }} className="text-sm px-2 py-2 font-medium  cursor-pointer w-25 bg-gray-800 hover:text-black hover:border-black hover:bg-white text-white tracking-wide ml-4 mt-4 outline-none  active:bg-white active:text-black ">Add to cart</button>
              
            </div>

          </div>

        ))

      )}















    </div>
  )





}

export default Wishlist