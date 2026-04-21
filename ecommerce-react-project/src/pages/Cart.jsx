import { useState } from 'react'
import { Link } from 'react-router-dom'

const Cart = ({ cart, setcart, increaseQty, decreaseQty }) => {

  const subTotal = cart.reduce(
    (total, product) => total + product.price * product.qty, 0
  )

  const shipping = subTotal > 1000 ? 0 : 50;
  const tax = subTotal * 0.18;
  const total = subTotal + shipping + tax;

  const removeFromCart = (id) => {
    const updateCart = cart.filter((product) => product.id !== id);
    setcart(updateCart)
  }

  return (
    <div>
      <h2 className='text-2xl flex justify-center pt-8'>Cart products</h2>

      {cart.length === 0 ? (
        <div className='text-3xl flex justify-center w-full p-20'>
          <p>Your Cart is Empty</p>
        </div>
      ) : (

        // 🔥 MAIN CONTAINER FIX
        <div className='flex flex-col lg:flex-row gap-10 p-5 shadow-sm shadow-gray-300'>

          {/* LEFT SIDE */}
          <div className='w-full lg:w-3/4'>
            {cart.map((product) => (
              <div
                key={product.id}
                className='p-2 mt-2 flex text-xl border border-gray-400 rounded-2xl lg:ml-20 ml-1 md:ml-3 shadow-lg shadow-blue-200 bg-gray-100 mb-5'
              >

                <img
                  src={product.img}
                  alt=""
                  className='lg:w-30 md:w-25 w-18 lg:h-25 h-15 md:h-23 mt-5 lg:ml-10 md:ml-8 ml-3'
                />

                <div className='lg:ml-10 md:ml-8 sm:ml-4 w-full'>
                  <p className='font-semibold lg:text-[15px] md:text-[14px] text-[12px]'>
                    {product.name}
                  </p>

                  <p className='lg:text-[14px] md:text-[12px] text-[11px] hidden lg:block mt-1'>
                    {product.discription}
                  </p>

                  <p className='text-[13px] mt-1 font-bold'>₹{product.price}</p>

                  <div className='flex justify-between items-center mt-2'>

                    {/* QTY */}
                    <div className="flex items-center">
                      <h3 className="text-sm font-semibold mr-2">Qty</h3>

                      <div className="flex border lg:w-25 md:w-20 w-24 h-8">
                        <button
                          onClick={() => decreaseQty(product.id)}
                          className="w-8 bg-gray-100"
                        >
                          -
                        </button>

                        <div className="w-8 flex items-center justify-center text-sm">
                          {product.qty}
                        </div>

                        <button
                          onClick={() => increaseQty(product.id)}
                          className="w-8 bg-gray-800 text-white"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* DELETE */}
                    <button
                      onClick={() => removeFromCart(product.id)}
                      className="text-black">
                      <i className="fa-solid fa-trash"></i>
                    </button>

                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT SIDE - SUMMARY */}
          <div className="w-full lg:w-80 bg-gray-100 rounded-md p-6 shadow-sm border border-gray-300 lg:sticky lg:top-3 h-max">

            <h3 className="text-base font-semibold text-slate-900">
              Order Summary
            </h3>

            <ul className="text-slate-500 font-medium text-sm divide-y divide-gray-300 mt-4">
              <li className="flex py-3">
                Subtotal
                <span className="ml-auto font-semibold text-slate-900">
                  ₹{subTotal}
                </span>
              </li>

              <li className="flex py-3">
                Shipping
                <span className="ml-auto font-semibold text-slate-900">
                  ₹{shipping}
                </span>
              </li>

              <li className="flex py-3">
                Tax
                <span className="ml-auto font-semibold text-slate-900">
                  ₹{tax}
                </span>
              </li>

              <li className="flex py-3 font-semibold text-slate-900">
                Total
                <span className="ml-auto">₹{total}</span>
              </li>
            </ul>

            <button
              type="button"
              className="mt-6 text-sm font-medium px-4 py-2.5 text-white tracking-wide w-full bg-gray-900 hover:bg-white hover:text-black rounded-md cursor-pointer"
            >
              Proceed to Checkout
            </button>

          </div>

        </div>
      )}
    </div>
  )
}

export default Cart