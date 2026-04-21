import React, { useState } from 'react'
import { Link } from 'react-router-dom'

import products from '../data.js/products'


const Product = ({addTocart, addToWishlist}) => {

  
  return (
    <div>

<div className="bg-sky-100 px-4 py-8">
      <div className="mx-auto lg:max-w-6xl md:max-w-4xl">
        <div className="border-b border-gray-300 pb-4">
          <h2 className="text-slate-900 text-2xl font-bold">Trending Products</h2>
          <p className="text-slate-600 mt-2">Out the most popular and trending products.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 min-[1200px]:!grid-cols-4 gap-4 mt-8">
          <div className="bg-white p-3 cursor-pointer shadow-sm border border-gray-200 rounded-md hover:scale-[1.2] transition-all">
            <Link to ={`/product/${108}`}  href="javascript:void(0)" className="block">
              <div className="sm:aspect-[140/84] aspect-[140/100] w-full overflow-hidden mx-auto">
                <img src="https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQEPOaKqMfhOfKM3NLLpVhCti1NItLErAR4VE0v5GnZ9pPCYlv5wP46UMMygA01MW6YXCjZo5FsPqHPwCGs6A9TVGpSDaCw0E7FbHppTks" alt="product1"
                  className="w-full h-full object-contain" />
              </div>
              <hr className="my-4 border-gray-300" />
              <div className="text-center">
                <h3 className="text-sm font-semibold text-slate-900">Lenovo LOQ 12th Gen Gaming Laptop</h3>
                <h4 className="text-sm text-blue-600 font-bold mt-2">₹59,999–₹67,990</h4>
                
              </div>
            </Link>


            <div className="flex items-center gap-2 mt-4">
              <div 
                className="bg-pink-200 hover:bg-pink-300 w-12 h-9 flex items-center justify-center rounded-sm cursor-pointer" title="Wishlist">
                <svg  onClick={()=>addToWishlist({ id:9,img:'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQEPOaKqMfhOfKM3NLLpVhCti1NItLErAR4VE0v5GnZ9pPCYlv5wP46UMMygA01MW6YXCjZo5FsPqHPwCGs6A9TVGpSDaCw0E7FbHppTks',name:'Lenovo LOQ 12th Gen Gaming Laptop',price:59999,discription:'Lenovo LOQ Intel Core i5 12th Gen 12450HX - (12 GB/512 GB SSD/Windows 11 Home/4 GB Graphics/NVIDIA GeForce RTX 2050) LOQ 15IAX9 Gaming Laptop (15.6 Inch, Luna Grey, 2.38 kg)'})} xmlns="http://www.w3.org/2000/svg" width="16px" className="fill-pink-600 inline-block" viewBox="0 0 64 64">
                  <path
                    d="M45.5 4A18.53 18.53 0 0 0 32 9.86 18.5 18.5 0 0 0 0 22.5C0 40.92 29.71 59 31 59.71a2 2 0 0 0 2.06 0C34.29 59 64 40.92 64 22.5A18.52 18.52 0 0 0 45.5 4ZM32 55.64C26.83 52.34 4 36.92 4 22.5a14.5 14.5 0 0 1 26.36-8.33 2 2 0 0 0 3.27 0A14.5 14.5 0 0 1 60 22.5c0 14.41-22.83 29.83-28 33.14Z"
                    data-original="#000000"></path>
                </svg>
              </div>
              <button type="button" onClick={()=>addTocart({ id:9,img:'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQEPOaKqMfhOfKM3NLLpVhCti1NItLErAR4VE0v5GnZ9pPCYlv5wP46UMMygA01MW6YXCjZo5FsPqHPwCGs6A9TVGpSDaCw0E7FbHppTks',name:'Lenovo LOQ 12th Gen Gaming Laptop',price:59999,discription:'Lenovo LOQ Intel Core i5 12th Gen 12450HX - (12 GB/512 GB SSD/Windows 11 Home/4 GB Graphics/NVIDIA GeForce RTX 2050) LOQ 15IAX9 Gaming Laptop (15.6 Inch, Luna Grey, 2.38 kg)'})} className="text-sm font-medium px-2 cursor-pointer min-h-[36px] w-full  bg-gray-900 active:bg-white active:text-black text-white tracking-wide ml-auto outline-0 border-0 rounded-sm">Add to cart</button>
            </div>
          </div>

          <div className="bg-white p-3 cursor-pointer shadow-sm border border-gray-200 rounded-md hover:scale-[1.2] transition-all">
            <Link to ={`/product/${109}`} href="javascript:void(0)" className="block">
              <div className="sm:aspect-[140/84] aspect-[140/100] w-full overflow-hidden mx-auto">
                <img src="https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRIjsQIH5P1RjZe93sBbqltTF7kYKIS3K7jMlu_Hm9JVPtJViyuamdXt0gmj9y7tGshD5BtUJt8Ra2LwYyUvX6jclx_lj6-bf8y9DaA_yteeRQgTmZqWQ" alt="product2"
                  className="w-full h-full object-contain" />
              </div>
              <hr className="my-4 border-gray-300" />
              <div className="text-center">
                <h3 className="text-sm font-semibold text-slate-900">Samsung Galaxy S25 5G  <br />15.64 cm display</h3>
                <h4 className="text-sm text-blue-600 font-bold mt-2">74,999–₹80,999</h4>
              </div>
            </Link>


            <div className="flex items-center gap-2 mt-4 pb-0.5">
              <div
                className="bg-pink-200 hover:bg-pink-300 w-12 h-9 flex items-center justify-center rounded-sm cursor-pointer" title="Wishlist">
                <svg   onClick={()=>addToWishlist({id:10,img:'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRIjsQIH5P1RjZe93sBbqltTF7kYKIS3K7jMlu_Hm9JVPtJViyuamdXt0gmj9y7tGshD5BtUJt8Ra2LwYyUvX6jclx_lj6-bf8y9DaA_yteeRQgTmZqWQ',name:'Samsung Galaxy S25 5G',price:74999,discription:'Samsung Galaxy S25 5G Smartphone with Galaxy AI (Silver Shadow, 12GB RAM, 256GB Storage), Snapdragon 8 Elite, 50 MP Camera with ProVisual Engine and 4000mAh Battery'})} xmlns="http://www.w3.org/2000/svg" width="16px" className="fill-pink-600 inline-block" viewBox="0 0 64 64">
                  <path
                    d="M45.5 4A18.53 18.53 0 0 0 32 9.86 18.5 18.5 0 0 0 0 22.5C0 40.92 29.71 59 31 59.71a2 2 0 0 0 2.06 0C34.29 59 64 40.92 64 22.5A18.52 18.52 0 0 0 45.5 4ZM32 55.64C26.83 52.34 4 36.92 4 22.5a14.5 14.5 0 0 1 26.36-8.33 2 2 0 0 0 3.27 0A14.5 14.5 0 0 1 60 22.5c0 14.41-22.83 29.83-28 33.14Z"
                    data-original="#000000"></path>
                </svg>
              </div>
              <button type="button" onClick={()=>addTocart({id:10,img:'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRIjsQIH5P1RjZe93sBbqltTF7kYKIS3K7jMlu_Hm9JVPtJViyuamdXt0gmj9y7tGshD5BtUJt8Ra2LwYyUvX6jclx_lj6-bf8y9DaA_yteeRQgTmZqWQ',name:'Samsung Galaxy S25 5G',price:74999,discription:'Samsung Galaxy S25 5G Smartphone with Galaxy AI (Silver Shadow, 12GB RAM, 256GB Storage), Snapdragon 8 Elite, 50 MP Camera with ProVisual Engine and 4000mAh Battery'})} className="text-sm font-medium px-2 cursor-pointer min-h-[36px] w-full  bg-gray-900 active:bg-white active:text-black text-white tracking-wide ml-auto outline-0 border-0 rounded-sm">Add to cart</button>
            </div>
          </div>

          <div className="bg-white p-3 cursor-pointer shadow-sm border border-gray-200 rounded-md hover:scale-[1.2] transition-all">
            <Link to ={`/product/${110}`} href="javascript:void(0)" className="block">
              <div className="sm:aspect-[140/84] aspect-[140/100] w-full overflow-hidden mx-auto">
                <img src="https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRVj0i-G2aWpbTmn6d1MlNxOwphpllrUBa_2goqeDm3feVnH9dRGCXy76saZAE8KyKwRKsm0f7e2FkcqHULbm18eKuzQxS4EMhNAGb7KUtgIu1pdygeIuTm" alt="product3"
                  className="w-full h-full object-contain" />
              </div>
              <hr className="my-4 border-gray-300" />
              <div className="text-center">
                <h3 className="text-sm font-semibold text-slate-900">Lenovo IdeaPad Slim 3i 13th Gen Laptop</h3>
                <h4 className="text-sm text-blue-600 font-bold mt-2">₹69,990–₹77,990</h4>
              </div>
            </Link>

            <div className="flex items-center gap-2 mt-4">
              <div
                className="bg-pink-200 hover:bg-pink-300 w-12 h-9 flex items-center justify-center rounded-sm cursor-pointer" title="Wishlist">
                <svg onClick={()=>addToWishlist({id:11,img:'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRVj0i-G2aWpbTmn6d1MlNxOwphpllrUBa_2goqeDm3feVnH9dRGCXy76saZAE8KyKwRKsm0f7e2FkcqHULbm18eKuzQxS4EMhNAGb7KUtgIu1pdygeIuTm',name:'Lenovo IdeaPad Slim 3i 13th Gen Laptop',price:69990,discription:'Lenovo IdeaPad Slim 3 13th Gen Intel Core i3 15.6 inch (39.6cm) FHD Laptop (8GB/512GB SSD/Windows 11/Office 2021/Alexa Built-in/1Yr ADP Free/3 Month Game Pass/Arctic Grey/1.62Kg), 82X70033IN'})} xmlns="http://www.w3.org/2000/svg" width="16px" className="fill-pink-600 inline-block" viewBox="0 0 64 64">
                  <path
                    d="M45.5 4A18.53 18.53 0 0 0 32 9.86 18.5 18.5 0 0 0 0 22.5C0 40.92 29.71 59 31 59.71a2 2 0 0 0 2.06 0C34.29 59 64 40.92 64 22.5A18.52 18.52 0 0 0 45.5 4ZM32 55.64C26.83 52.34 4 36.92 4 22.5a14.5 14.5 0 0 1 26.36-8.33 2 2 0 0 0 3.27 0A14.5 14.5 0 0 1 60 22.5c0 14.41-22.83 29.83-28 33.14Z"
                    data-original="#000000"></path>
                </svg>
              </div>
              <button type="button" onClick={()=>addTocart({id:11,img:'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRVj0i-G2aWpbTmn6d1MlNxOwphpllrUBa_2goqeDm3feVnH9dRGCXy76saZAE8KyKwRKsm0f7e2FkcqHULbm18eKuzQxS4EMhNAGb7KUtgIu1pdygeIuTm',name:'Lenovo IdeaPad Slim 3i 13th Gen Laptop',price:69990,discription:'Lenovo IdeaPad Slim 3 13th Gen Intel Core i3 15.6 inch (39.6cm) FHD Laptop (8GB/512GB SSD/Windows 11/Office 2021/Alexa Built-in/1Yr ADP Free/3 Month Game Pass/Arctic Grey/1.62Kg), 82X70033IN'})} className="text-sm font-medium px-2 cursor-pointer min-h-[36px] w-full  bg-gray-900 active:bg-white active:text-black text-white tracking-wide ml-auto outline-0 border-0 rounded-sm">Add to cart</button>
            </div>
          </div>

          <div className="bg-white p-3 cursor-pointer shadow-sm border border-gray-200 rounded-md hover:scale-[1.2] transition-all">
            <Link to ={`/product/${111}`} href="javascript:void(0)" className="block">
              <div className="sm:aspect-[140/84] aspect-[140/100] w-full overflow-hidden mx-auto">
                <img src="https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRRYhqfwdz6I4i9wPcZHDGz6CttuPb4YNoLXOxCUg11r96YSRr3eBE_yIoU4r0Ud4Tg5-0tZBO5qcQUcnJzLqvYbUw-RZRJI-kga1cS" alt="product4"
                  className="w-full h-full object-contain" />
              </div>
              <hr className="my-4 border-gray-300" />
              <div className="text-center">
                <h3 className="text-sm font-semibold text-slate-900">Asus Vivobook 15 Laptop</h3>
                <h4 className="text-sm text-blue-600 font-bold mt-2">₹46,273</h4>
              </div>
            </Link>

            <div className="flex items-center gap-2 mt-4">
              <div
                className="bg-pink-200 hover:bg-pink-300 w-12 h-9 flex items-center justify-center rounded-sm cursor-pointer" title="Wishlist">
                <svg onClick={()=>addToWishlist({id:12,img:'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRRYhqfwdz6I4i9wPcZHDGz6CttuPb4YNoLXOxCUg11r96YSRr3eBE_yIoU4r0Ud4Tg5-0tZBO5qcQUcnJzLqvYbUw-RZRJI-kga1cS',name:'Asus Vivobook 15 Laptop',price:46273,discription:'Primebook 2 Max 2025 (New Launch) | 8GB RAM, 256GB UFS Storage | 15.6-Inch Full HD IPS Display | 12hrs Battery | MediaTek Helio G99 | Android 15 (PrimeOS 3.0) | Backlit Keyboard | in-Built AI (Gray)'})} xmlns="http://www.w3.org/2000/svg" width="16px" className="fill-pink-600 inline-block" viewBox="0 0 64 64">
                  <path
                    d="M45.5 4A18.53 18.53 0 0 0 32 9.86 18.5 18.5 0 0 0 0 22.5C0 40.92 29.71 59 31 59.71a2 2 0 0 0 2.06 0C34.29 59 64 40.92 64 22.5A18.52 18.52 0 0 0 45.5 4ZM32 55.64C26.83 52.34 4 36.92 4 22.5a14.5 14.5 0 0 1 26.36-8.33 2 2 0 0 0 3.27 0A14.5 14.5 0 0 1 60 22.5c0 14.41-22.83 29.83-28 33.14Z"
                    data-original="#000000"></path>
                </svg>
              </div>
              <button type="button"  onClick={()=>addTocart({id:12,img:'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRRYhqfwdz6I4i9wPcZHDGz6CttuPb4YNoLXOxCUg11r96YSRr3eBE_yIoU4r0Ud4Tg5-0tZBO5qcQUcnJzLqvYbUw-RZRJI-kga1cS',name:'Asus Vivobook 15 Laptop',price:46273,discription:'Primebook 2 Max 2025 (New Launch) | 8GB RAM, 256GB UFS Storage | 15.6-Inch Full HD IPS Display | 12hrs Battery | MediaTek Helio G99 | Android 15 (PrimeOS 3.0) | Backlit Keyboard | in-Built AI (Gray)'})}className="text-sm font-medium px-2 cursor-pointer min-h-[36px] w-full  bg-gray-900 active:bg-white active:text-black text-white tracking-wide ml-auto outline-0 border-0 rounded-sm">Add to cart</button>
            </div>
          </div>

          <div className="bg-white p-3 cursor-pointer shadow-sm border border-gray-200 rounded-md hover:scale-[1.2] transition-all">
            <Link to ={`/product/${112}`} href="javascript:void(0)" className="block">
              <div className="sm:aspect-[140/84] aspect-[140/100] w-full overflow-hidden mx-auto">
                <img src="https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQRvCZVD6D5jbBkPUYq5mzThCLsoVKfucDK2Su3YZDgTfMPH2E6i8Q3gcBUjBLPAqPEHOyZ-jlQQqEsVL9UgEt78PSh0-ua5dU62TkLuwk9OzubCfQPmw" alt="product5"
                  className="w-full h-full object-contain" />
              </div>
              <hr className="my-4 border-gray-300" />
              <div className="text-center">
                <h3 className="text-sm font-semibold text-slate-900">Apple iPhone 14 | A15 Bionic chip  </h3>
                <h4 className="text-sm text-blue-600 font-bold mt-2">₹52,190–₹54,900</h4>
              </div>
            </Link>

            <div className="flex items-center gap-2 mt-4">
              <div
                className="bg-pink-200 hover:bg-pink-300 w-12 h-9 flex items-center justify-center rounded-sm cursor-pointer" title="Wishlist">
                <svg  onClick={()=>addToWishlist({id:13,img:'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQRvCZVD6D5jbBkPUYq5mzThCLsoVKfucDK2Su3YZDgTfMPH2E6i8Q3gcBUjBLPAqPEHOyZ-jlQQqEsVL9UgEt78PSh0-ua5dU62TkLuwk9OzubCfQPmw',name:'Apple iPhone 14 | A15 Bionic chip ',price:54900,discription:'iPhone 14 Plus 128 GB: 5G Mobile Phone with Camera Control, A18 Chip and a Big Boost in Battery Life. Works with AirPods; Black'})} xmlns="http://www.w3.org/2000/svg" width="16px" className="fill-pink-600 inline-block" viewBox="0 0 64 64">
                  <path
                    d="M45.5 4A18.53 18.53 0 0 0 32 9.86 18.5 18.5 0 0 0 0 22.5C0 40.92 29.71 59 31 59.71a2 2 0 0 0 2.06 0C34.29 59 64 40.92 64 22.5A18.52 18.52 0 0 0 45.5 4ZM32 55.64C26.83 52.34 4 36.92 4 22.5a14.5 14.5 0 0 1 26.36-8.33 2 2 0 0 0 3.27 0A14.5 14.5 0 0 1 60 22.5c0 14.41-22.83 29.83-28 33.14Z"
                    data-original="#000000"></path>
                </svg>
              </div>
              <button type="button"  onClick={()=>addTocart({id:13,img:'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQRvCZVD6D5jbBkPUYq5mzThCLsoVKfucDK2Su3YZDgTfMPH2E6i8Q3gcBUjBLPAqPEHOyZ-jlQQqEsVL9UgEt78PSh0-ua5dU62TkLuwk9OzubCfQPmw',name:'Apple iPhone 14 | A15 Bionic chip ',price:54900,discription:'iPhone 14 Plus 128 GB: 5G Mobile Phone with Camera Control, A18 Chip and a Big Boost in Battery Life. Works with AirPods; Black'})}className="text-sm font-medium px-2 cursor-pointer min-h-[36px] w-full  bg-gray-900 active:bg-white active:text-black text-white tracking-wide ml-auto outline-0 border-0 rounded-sm">Add to cart</button>
            </div>
          </div>

          <div className="bg-white p-3 cursor-pointer shadow-sm border border-gray-200 rounded-md hover:scale-[1.2] transition-all">
            <Link to ={`/product/${113}`} href="javascript:void(0)" className="block">
              <div className="sm:aspect-[140/84] aspect-[140/100] w-full overflow-hidden mx-auto">
                <img src="https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQJOHguL-q-SoqKo7dz7xr83ZTLFWxwhe_tvquCjo02MYIUw60ZedXDAKhfR93H1bQkcsBps2-0YhWJsKpwhVj-l8aa_9loOny9XptHRlec6iLldicePUFMuw" alt="product6"
                  className="w-full h-full object-contain" />
              </div>
              <hr className="my-4 border-gray-300" />
              <div className="text-center">
                <h3 className="text-sm font-semibold text-slate-900">Oppo F27 Pro+ 5G tarry Purple 64GB </h3>
                <h4 className="text-sm text-blue-600 font-bold mt-2">₹23,499–₹25,999</h4>
              </div>
            </Link>

            <div className="flex items-center gap-2 mt-4">
              <div
                className="bg-pink-200 hover:bg-pink-300 w-12 h-9 flex items-center justify-center rounded-sm cursor-pointer" title="Wishlist">
                <svg onClick={()=>addToWishlist({id:14,img:'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQJOHguL-q-SoqKo7dz7xr83ZTLFWxwhe_tvquCjo02MYIUw60ZedXDAKhfR93H1bQkcsBps2-0YhWJsKpwhVj-l8aa_9loOny9XptHRlec6iLldicePUFMuw',name:'Oppo F27 Pro+ 5G tarry Purple 64GB',price:25999,discription:'Test Oppo F27 Pro+ 5G (Midnight Navy, 8GB RAM, 128GB Storage) Without Offer'})} xmlns="http://www.w3.org/2000/svg" width="16px" className="fill-pink-600 inline-block" viewBox="0 0 64 64">
                  <path
                    d="M45.5 4A18.53 18.53 0 0 0 32 9.86 18.5 18.5 0 0 0 0 22.5C0 40.92 29.71 59 31 59.71a2 2 0 0 0 2.06 0C34.29 59 64 40.92 64 22.5A18.52 18.52 0 0 0 45.5 4ZM32 55.64C26.83 52.34 4 36.92 4 22.5a14.5 14.5 0 0 1 26.36-8.33 2 2 0 0 0 3.27 0A14.5 14.5 0 0 1 60 22.5c0 14.41-22.83 29.83-28 33.14Z"
                    data-original="#000000"></path>
                </svg>
              </div>
              <button type="button" onClick={()=>addTocart({id:14,img:'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQJOHguL-q-SoqKo7dz7xr83ZTLFWxwhe_tvquCjo02MYIUw60ZedXDAKhfR93H1bQkcsBps2-0YhWJsKpwhVj-l8aa_9loOny9XptHRlec6iLldicePUFMuw',name:'Oppo F27 Pro+ 5G tarry Purple 64GB',price:25999,discription:'Test Oppo F27 Pro+ 5G (Midnight Navy, 8GB RAM, 128GB Storage) Without Offer'})} className="text-sm font-medium px-2 cursor-pointer min-h-[36px] w-full  bg-gray-900 active:bg-white active:text-black text-white tracking-wide ml-auto outline-0 border-0 rounded-sm">Add to cart</button>
            </div>
          </div>

          <div className="bg-white p-3 cursor-pointer shadow-sm border border-gray-200 rounded-md hover:scale-[1.2] transition-all">
            <Link to ={`/product/${114}`} href="javascript:void(0)" className="block">
              <div className="sm:aspect-[140/84] aspect-[140/100] w-full overflow-hidden mx-auto">
                <img src="https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSAUSQkc12EWCnTHx2PyP2fQ1wAAa5s5KvZxMT-tk7PSupWYtFGBjlPuE8V6g-YmsVaCE4nm-r8dLZpJn9E8lXa8RwB_5VeSkj381hY3Q" alt="product7"
                  className="w-full h-full object-contain" />
              </div>
              <hr className="my-4 border-gray-300" />
              <div className="text-center">
                <h3 className="text-sm font-semibold text-slate-900">HP 15-fd0682TU Laptop (Intel Core 5-120U/Silver)</h3>
                <h4 className="text-sm text-blue-600 font-bold mt-2">₹59,900–₹65,999</h4>
              </div>
            </Link>

            <div className="flex items-center gap-2 mt-4">
              <div
                className="bg-pink-200 hover:bg-pink-300 w-12 h-9 flex items-center justify-center rounded-sm cursor-pointer" title="Wishlist">
                <svg onClick={()=>addToWishlist({id:15,img:'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSAUSQkc12EWCnTHx2PyP2fQ1wAAa5s5KvZxMT-tk7PSupWYtFGBjlPuE8V6g-YmsVaCE4nm-r8dLZpJn9E8lXa8RwB_5VeSkj381hY3Q',name:'HP 15-fd0682TU Laptop (Intel Core 5-120U/Silver)',price:65999,discription:'HP 15, Intel Core Ultra 5 125H (24GB DDR5, 1TB SSD), Micro-Edge, Anti-Glare, FHD, 15/39.6cm, Win11, M365* Office24, Silver, 1.65kg, FD1458TU, FHD Camera, Backlit, Touch Laptop'})} xmlns="http://www.w3.org/2000/svg" width="16px" className="fill-pink-600 inline-block" viewBox="0 0 64 64">
                  <path
                    d="M45.5 4A18.53 18.53 0 0 0 32 9.86 18.5 18.5 0 0 0 0 22.5C0 40.92 29.71 59 31 59.71a2 2 0 0 0 2.06 0C34.29 59 64 40.92 64 22.5A18.52 18.52 0 0 0 45.5 4ZM32 55.64C26.83 52.34 4 36.92 4 22.5a14.5 14.5 0 0 1 26.36-8.33 2 2 0 0 0 3.27 0A14.5 14.5 0 0 1 60 22.5c0 14.41-22.83 29.83-28 33.14Z"
                    data-original="#000000"></path>
                </svg>
              </div>
              <button type="button" onClick={()=>addTocart({id:15,img:'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSAUSQkc12EWCnTHx2PyP2fQ1wAAa5s5KvZxMT-tk7PSupWYtFGBjlPuE8V6g-YmsVaCE4nm-r8dLZpJn9E8lXa8RwB_5VeSkj381hY3Q',name:'HP 15-fd0682TU Laptop (Intel Core 5-120U/Silver)',price:65999,discription:'HP 15, Intel Core Ultra 5 125H (24GB DDR5, 1TB SSD), Micro-Edge, Anti-Glare, FHD, 15/39.6cm, Win11, M365* Office24, Silver, 1.65kg, FD1458TU, FHD Camera, Backlit, Touch Laptop'})} className="text-sm font-medium px-2 cursor-pointer min-h-[36px] w-full  bg-gray-900 active:bg-white active:text-black text-white tracking-wide ml-auto outline-0 border-0 rounded-sm">Add to cart</button>
            </div>
          </div>

          <div className="bg-white p-3 cursor-pointer shadow-sm border border-gray-200 rounded-md hover:scale-[1.2] transition-all">
            <Link to ={`/product/${115}`} href="javascript:void(0)" className="block">
              <div className="sm:aspect-[140/84] aspect-[140/100] w-full overflow-hidden mx-auto">
                <img src="https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcTz5kLLHQKDmDgUvSdHHuNS3ePixwIV0ZhEABqMgvVmDbqWWzi1b1O53d1leGI0cni3UQRTl8zFV0_PiCwbcygPL90dGslLfZoADPLw7w" alt="product8"
                  className="w-full h-full object-contain" />
              </div>
              <hr className="my-4 border-gray-300" />
              <div className="text-center">
                <h3 className="text-sm font-semibold text-slate-900">Sell Dell Inspiron 3520 (Intel Core i3 12th Gen CPU) Laptop</h3>
                <h4 className="text-sm text-blue-600 font-bold mt-2">₹24,690</h4>
              </div>
            </Link>

            <div className="flex items-center gap-2 mt-4">
              <div
                className="bg-pink-200 hover:bg-pink-300 w-12 h-9 flex items-center justify-center rounded-sm cursor-pointer" title="Wishlist">
                <svg onClick={()=>addToWishlist({id:16,img:'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcTz5kLLHQKDmDgUvSdHHuNS3ePixwIV0ZhEABqMgvVmDbqWWzi1b1O53d1leGI0cni3UQRTl8zFV0_PiCwbcygPL90dGslLfZoADPLw7w',name:'Sell Dell Inspiron 3520 (Intel Core i3 12th Gen CPU) Laptop',price:24690,discription:'Primebook 2 Max 2025 (New Launch) | 8GB RAM, 256GB UFS Storage | 15.6-Inch Full HD IPS Display | 12hrs Battery | MediaTek Helio G99 | Android 15 (PrimeOS 3.0) | Backlit Keyboard | in-Built AI (Gray)'})} xmlns="http://www.w3.org/2000/svg" width="16px" className="fill-pink-600 inline-block" viewBox="0 0 64 64">
                  <path
                    d="M45.5 4A18.53 18.53 0 0 0 32 9.86 18.5 18.5 0 0 0 0 22.5C0 40.92 29.71 59 31 59.71a2 2 0 0 0 2.06 0C34.29 59 64 40.92 64 22.5A18.52 18.52 0 0 0 45.5 4ZM32 55.64C26.83 52.34 4 36.92 4 22.5a14.5 14.5 0 0 1 26.36-8.33 2 2 0 0 0 3.27 0A14.5 14.5 0 0 1 60 22.5c0 14.41-22.83 29.83-28 33.14Z"
                    data-original="#000000"></path>
                </svg>
              </div>
              <button type="button" onClick={()=>addTocart({id:16,img:'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcTz5kLLHQKDmDgUvSdHHuNS3ePixwIV0ZhEABqMgvVmDbqWWzi1b1O53d1leGI0cni3UQRTl8zFV0_PiCwbcygPL90dGslLfZoADPLw7w',name:'Sell Dell Inspiron 3520 (Intel Core i3 12th Gen CPU) Laptop',price:24690,discription:'Primebook 2 Max 2025 (New Launch) | 8GB RAM, 256GB UFS Storage | 15.6-Inch Full HD IPS Display | 12hrs Battery | MediaTek Helio G99 | Android 15 (PrimeOS 3.0) | Backlit Keyboard | in-Built AI (Gray)'})} className="text-sm font-medium px-2 cursor-pointer min-h-[36px] w-full  bg-gray-900 active:bg-white active:text-black text-white tracking-wide ml-auto outline-0 border-0 rounded-sm">Add to cart</button>
            </div>
          </div>

          <div className="bg-white p-3 cursor-pointer shadow-sm border border-gray-200 rounded-md hover:scale-[1.2] transition-all">
            <Link to ={`/product/${116}`} href="javascript:void(0)" className="block">
              <div className="sm:aspect-[140/84] aspect-[140/100] w-full overflow-hidden mx-auto">
                <img src="https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQJWU6pBJiOrmKkNQpgO7sDboDOL6XxOPt_xoDB9BcJQmXftBaCcMWDxip9keU6gdl3exelaY8jc9LL_ANqi1k2qQk6Kg5zJhrdRaAvQdoMyeQDf8ivz8qxkw" alt="product1"
                  className="w-full h-full object-contain" />
              </div>
              <hr className="my-4 border-gray-300" />
              <div className="text-center">
                <h3 className="text-sm font-semibold text-slate-900">Oppo 5G 6GB RAM, 128GB Storage (Any Color)</h3>
                <h4 className="text-sm text-blue-600 font-bold mt-2">₹18,947–₹19,299</h4>
              </div>
            </Link>

            <div className="flex items-center gap-2 mt-4">
              <div
                className="bg-pink-200 hover:bg-pink-300 w-12 h-9 flex items-center justify-center rounded-sm cursor-pointer" title="Wishlist">
                <svg onClick={()=>addToWishlist({id:17,img:'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQJWU6pBJiOrmKkNQpgO7sDboDOL6XxOPt_xoDB9BcJQmXftBaCcMWDxip9keU6gdl3exelaY8jc9LL_ANqi1k2qQk6Kg5zJhrdRaAvQdoMyeQDf8ivz8qxkw',name:'Oppo 5G 6GB RAM, 128GB Storage (Any Color)',price:19299,discription:'Oppo A6 5G (Ice White, 6GB RAM,128GB Storage) with No Cost EMI/Additional Exchange Offers'})} xmlns="http://www.w3.org/2000/svg" width="16px" className="fill-pink-600 inline-block" viewBox="0 0 64 64">
                  <path
                    d="M45.5 4A18.53 18.53 0 0 0 32 9.86 18.5 18.5 0 0 0 0 22.5C0 40.92 29.71 59 31 59.71a2 2 0 0 0 2.06 0C34.29 59 64 40.92 64 22.5A18.52 18.52 0 0 0 45.5 4ZM32 55.64C26.83 52.34 4 36.92 4 22.5a14.5 14.5 0 0 1 26.36-8.33 2 2 0 0 0 3.27 0A14.5 14.5 0 0 1 60 22.5c0 14.41-22.83 29.83-28 33.14Z"
                    data-original="#000000"></path>
                </svg>
              </div>
              <button type="button" onClick={()=>addTocart({id:17,img:'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQJWU6pBJiOrmKkNQpgO7sDboDOL6XxOPt_xoDB9BcJQmXftBaCcMWDxip9keU6gdl3exelaY8jc9LL_ANqi1k2qQk6Kg5zJhrdRaAvQdoMyeQDf8ivz8qxkw',name:'Oppo 5G 6GB RAM, 128GB Storage (Any Color)',price:19299,discription:'Oppo A6 5G (Ice White, 6GB RAM,128GB Storage) with No Cost EMI/Additional Exchange Offers'})} className="text-sm font-medium px-2 cursor-pointer min-h-[36px] w-full  bg-gray-900 active:bg-white active:text-black text-white tracking-wide ml-auto outline-0 border-0 rounded-sm">Add to cart</button>
            </div>
          </div>

          <div className="bg-white p-3 cursor-pointer shadow-sm border border-gray-200 rounded-md hover:scale-[1.2] transition-all">
            <Link to ={`/product/${117}`} href="javascript:void(0)" className="block">
              <div className="sm:aspect-[140/84] aspect-[140/100] w-full overflow-hidden mx-auto">
                <img src="https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQ6pwAEkoEkPOa3CQuBtulH7LzIQn8giR-B9IcSqYQ5nqiB566iVn2qbTtrm9BGXJ_neneSdKauEmjfoxD7bSwU80C4_PQX0fqIjbc0ceTs4SY6M3lkqQ" alt="product2"
                  className="w-full h-full object-contain" />
              </div>
              <hr className="my-4 border-gray-300" />
              <div className="text-center">
                <h3 className="text-sm font-semibold text-slate-900">Google Pixel 9a 5G  (Porcelain, 256 GB) (8 GB RAM)</h3>
                <h4 className="text-sm text-blue-600 font-bold mt-2">₹37,999–₹40,837</h4>
              </div>
            </Link>

            <div className="flex items-center gap-2 mt-4">
              <div
                className="bg-pink-200 hover:bg-pink-300 w-12 h-9 flex items-center justify-center rounded-sm cursor-pointer" title="Wishlist">
                <svg  onClick={()=>addToWishlist({id:18,img:'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQ6pwAEkoEkPOa3CQuBtulH7LzIQn8giR-B9IcSqYQ5nqiB566iVn2qbTtrm9BGXJ_neneSdKauEmjfoxD7bSwU80C4_PQX0fqIjbc0ceTs4SY6M3lkqQ',name:'Google Pixel 9a 5G  (Porcelain, 256 GB) (8 GB RAM)',price:40837,discription:'Google Pixel 9a 5G (Porcelain, 8GB RAM, 256GB Storage)'})} xmlns="http://www.w3.org/2000/svg" width="16px" className="fill-pink-600 inline-block" viewBox="0 0 64 64">
                  <path
                    d="M45.5 4A18.53 18.53 0 0 0 32 9.86 18.5 18.5 0 0 0 0 22.5C0 40.92 29.71 59 31 59.71a2 2 0 0 0 2.06 0C34.29 59 64 40.92 64 22.5A18.52 18.52 0 0 0 45.5 4ZM32 55.64C26.83 52.34 4 36.92 4 22.5a14.5 14.5 0 0 1 26.36-8.33 2 2 0 0 0 3.27 0A14.5 14.5 0 0 1 60 22.5c0 14.41-22.83 29.83-28 33.14Z"
                    data-original="#000000"></path>
                </svg>
              </div>
              <button type="button" onClick={()=>addTocart({id:18,img:'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQ6pwAEkoEkPOa3CQuBtulH7LzIQn8giR-B9IcSqYQ5nqiB566iVn2qbTtrm9BGXJ_neneSdKauEmjfoxD7bSwU80C4_PQX0fqIjbc0ceTs4SY6M3lkqQ',name:'Google Pixel 9a 5G  (Porcelain, 256 GB) (8 GB RAM)',price:40837,discription:'Google Pixel 9a 5G (Porcelain, 8GB RAM, 256GB Storage)'})} className="text-sm font-medium px-2 cursor-pointer min-h-[36px] w-full  bg-gray-900 active:bg-white active:text-black text-white tracking-wide ml-auto outline-0 border-0 rounded-sm">Add to cart</button>
            </div>
          </div>

          <div className="bg-white p-3 cursor-pointer shadow-sm border border-gray-200 rounded-md hover:scale-[1.2] transition-all">
            <Link to ={`/product/${118}`} href="javascript:void(0)" className="block">
              <div className="sm:aspect-[140/84] aspect-[140/100] w-full overflow-hidden mx-auto">
                <img src="https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcTIb0uMdZvjKLY57ZS-Out-yor_MuCdArxfrC-BHxAv7e44DIwNveDlFmikF7JC74oGboM3UxDwalxujfBEOeuYC4lNJs6M4TOqVu6SCQdm-Yc2M9hDtA" alt="product3"
                  className="w-full h-full object-contain" />
              </div>
              <hr className="my-4 border-gray-300" />
              <div className="text-center">
                <h3 className="text-sm font-semibold text-slate-900">JioBook 11 2023 Android 4G Laptop  (11.6 inch, 990 grams)</h3>
                <h4 className="text-sm text-blue-600 font-bold mt-2">₹10,990–₹12,999</h4>
              </div>
            </Link>

            <div className="flex items-center gap-2 mt-4">
              <div
                className="bg-pink-200 hover:bg-pink-300 w-12 h-9 flex items-center justify-center rounded-sm cursor-pointer" title="Wishlist">
                <svg onClick={()=>addToWishlist({id:19,img:'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcTIb0uMdZvjKLY57ZS-Out-yor_MuCdArxfrC-BHxAv7e44DIwNveDlFmikF7JC74oGboM3UxDwalxujfBEOeuYC4lNJs6M4TOqVu6SCQdm-Yc2M9hDtA',name:'JioBook 11 2023 Android 4G Laptop  (11.6 inch, 990 grams)',price:12999,discription:'JioBook 11 with Lifetime Office | Android 4G Laptop Mediatek 8788 (JioOS) | Octa-core | 4GB RAM | 64 eMMC Storage | Thin and Light Laptop (11.6 inch, 990 Grams) | Dual Band WiFi + SIM | Blue'})} xmlns="http://www.w3.org/2000/svg" width="16px" className="fill-pink-600 inline-block" viewBox="0 0 64 64">
                  <path
                    d="M45.5 4A18.53 18.53 0 0 0 32 9.86 18.5 18.5 0 0 0 0 22.5C0 40.92 29.71 59 31 59.71a2 2 0 0 0 2.06 0C34.29 59 64 40.92 64 22.5A18.52 18.52 0 0 0 45.5 4ZM32 55.64C26.83 52.34 4 36.92 4 22.5a14.5 14.5 0 0 1 26.36-8.33 2 2 0 0 0 3.27 0A14.5 14.5 0 0 1 60 22.5c0 14.41-22.83 29.83-28 33.14Z"
                    data-original="#000000"></path>
                </svg>
              </div>
              <button type="button" onClick={()=>addTocart({id:19,img:'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcTIb0uMdZvjKLY57ZS-Out-yor_MuCdArxfrC-BHxAv7e44DIwNveDlFmikF7JC74oGboM3UxDwalxujfBEOeuYC4lNJs6M4TOqVu6SCQdm-Yc2M9hDtA',name:'JioBook 11 2023 Android 4G Laptop  (11.6 inch, 990 grams)',price:12999,discription:'JioBook 11 with Lifetime Office | Android 4G Laptop Mediatek 8788 (JioOS) | Octa-core | 4GB RAM | 64 eMMC Storage | Thin and Light Laptop (11.6 inch, 990 Grams) | Dual Band WiFi + SIM | Blue'})} className="text-sm font-medium px-2 cursor-pointer min-h-[36px] w-full  bg-gray-900 active:bg-white active:text-black text-white tracking-wide ml-auto outline-0 border-0 rounded-sm">Add to cart</button>
            </div>
          </div>

          <div className="bg-white p-3 cursor-pointer shadow-sm border border-gray-200 rounded-md hover:scale-[1.2] transition-all">
            <Link to ={`/product/${119}`} href="javascript:void(0)" className="block">
              <div className="sm:aspect-[140/84] aspect-[140/100] w-full overflow-hidden mx-auto">
                <img src="https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSb8JHwCw5Z9-GhO4nc6aDlV2-rglsE2ppu7odY5hYJISxI3e_fNaulD-VzMMlrDQYZZgtPWiTJgwXnh2qE8PuBvgfKl_My2CNI8L8T6bCERO9r5d91gQ" alt="product4"
                  className="w-full h-full object-contain" />
              </div>
              <hr className="my-4 border-gray-300" />
              <div className="text-center">
                <h3 className="text-sm font-semibold text-slate-900">Samsung Galaxy F05 64GB Twilight Blue color</h3>
                <h4 className="text-sm text-blue-600 font-bold mt-2">₹6,499</h4>
              </div>
            </Link>


            <div className="flex items-center gap-2 mt-4">
              <div
                className="bg-pink-200 hover:bg-pink-300 w-12 h-9 flex items-center justify-center rounded-sm cursor-pointer" title="Wishlist">
                <svg onClick={()=>addToWishlist({id:20,img:'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSb8JHwCw5Z9-GhO4nc6aDlV2-rglsE2ppu7odY5hYJISxI3e_fNaulD-VzMMlrDQYZZgtPWiTJgwXnh2qE8PuBvgfKl_My2CNI8L8T6bCERO9r5d91gQ',name:'Samsung Galaxy F05 64GB Twilight Blue color',price:6499,discription:'Samsung Galaxy F05 (Twilight Blue, 64 GB) (4 GB RAM)'})} xmlns="http://www.w3.org/2000/svg" width="16px" className="fill-pink-600 inline-block" viewBox="0 0 64 64">
                  <path
                    d="M45.5 4A18.53 18.53 0 0 0 32 9.86 18.5 18.5 0 0 0 0 22.5C0 40.92 29.71 59 31 59.71a2 2 0 0 0 2.06 0C34.29 59 64 40.92 64 22.5A18.52 18.52 0 0 0 45.5 4ZM32 55.64C26.83 52.34 4 36.92 4 22.5a14.5 14.5 0 0 1 26.36-8.33 2 2 0 0 0 3.27 0A14.5 14.5 0 0 1 60 22.5c0 14.41-22.83 29.83-28 33.14Z"
                    data-original="#000000"></path>
                </svg>
              </div>
              <button type="button" onClick={()=>addTocart({id:20,img:'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSb8JHwCw5Z9-GhO4nc6aDlV2-rglsE2ppu7odY5hYJISxI3e_fNaulD-VzMMlrDQYZZgtPWiTJgwXnh2qE8PuBvgfKl_My2CNI8L8T6bCERO9r5d91gQ',name:'Samsung Galaxy F05 64GB Twilight Blue color',price:6499,discription:'Samsung Galaxy F05 (Twilight Blue, 64 GB) (4 GB RAM)'})} className="text-sm font-medium px-2 cursor-pointer min-h-[36px] w-full  bg-gray-900 active:bg-white active:text-black text-white tracking-wide ml-auto outline-0 border-0 rounded-sm">Add to cart</button>
            </div>
          </div>

        </div>
      </div>
    </div>
    












      
      <div className="  p-4 mx-auto lg:max-w-6xl h-2xl md:max-w-3xl">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-white flex flex-col overflow-hidden hover:shadow-md transition-all">
          <div className="w-full bg-gray-50">
            <Link to ={`/product/${120}`} href="javascript:void(0)" className="block">
              <img src="https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTnW90iRhQc6VZTggfKqzkeoaj4potuFfAFQoqpyZDQqBeFlmawsCmYiUGFdeQLFnFU63n81QIGxwwNhoAU6KkNmZct7LYtiMoQjlg7YXLqjzR5KRcHYcPCQg" alt="Product 1"
                className="w-full object-cover object-top aspect-[260/307]" />
            </Link>
          </div>
          <div className="p-2 flex-1 flex flex-col">
            <div className="flex-1">
              <a href="javascript:void(0)" className="block border-0 outline-0">
                <h5 className="text-sm sm:text-base font-semibold text-slate-900 truncate">realme P4X Smartphone</h5>
              </a>
              <p className="text-sm mt-1 text-slate-600 truncate">6.72 inch 6GB RAM 128GB ROM </p>
              <div className="flex flex-wrap justify-between gap-2 mt-3">
                <div className="flex gap-2">
                  <h6 className="text-sm sm:text-base font-bold text-slate-900">₹15,898</h6>
                  <h6 className="text-sm sm:text-base text-slate-600"><strike>₹16,898</strike></h6>
                </div>
                <div className="flex items-center gap-0.5">
                  <svg className="w-[14px] h-[14px] fill-blue-600" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                  </svg>
                  <svg className="w-[14px] h-[14px] fill-blue-600" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                  </svg>
                  <svg className="w-[14px] h-[14px] fill-blue-600" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                  </svg>
                  <svg className="w-[14px] h-[14px] fill-[#CED5D8]" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                  </svg>
                  <svg className="w-[14px] h-[14px] fill-[#CED5D8]" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 mt-4">
              <div
                className="bg-pink-200 hover:bg-pink-300 w-12 h-9 flex items-center justify-center rounded-sm cursor-pointer" title="Wishlist">
                <svg  onClick={()=>addToWishlist({id:21, img:'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTnW90iRhQc6VZTggfKqzkeoaj4potuFfAFQoqpyZDQqBeFlmawsCmYiUGFdeQLFnFU63n81QIGxwwNhoAU6KkNmZct7LYtiMoQjlg7YXLqjzR5KRcHYcPCQg',name:'realme P4X Smartphone',price:15898,discription:'realme P4X Smartphone 6.72 inch 144Hz Display 7000mAh Titan Bettery 45W Fast Charge 6GB RAM 128GB ROM Dimensity 7400 Ultra 5G Chipset IP64 Waterproof Dual SIM (Matte Sliver)'})} xmlns="http://www.w3.org/2000/svg" width="16px" className="fill-pink-600 inline-block" viewBox="0 0 64 64">
                  <path
                    d="M45.5 4A18.53 18.53 0 0 0 32 9.86 18.5 18.5 0 0 0 0 22.5C0 40.92 29.71 59 31 59.71a2 2 0 0 0 2.06 0C34.29 59 64 40.92 64 22.5A18.52 18.52 0 0 0 45.5 4ZM32 55.64C26.83 52.34 4 36.92 4 22.5a14.5 14.5 0 0 1 26.36-8.33 2 2 0 0 0 3.27 0A14.5 14.5 0 0 1 60 22.5c0 14.41-22.83 29.83-28 33.14Z"
                    data-original="#000000"></path>
                </svg>
              </div>
              <button type="button" onClick={()=>addTocart({id:21, img:'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTnW90iRhQc6VZTggfKqzkeoaj4potuFfAFQoqpyZDQqBeFlmawsCmYiUGFdeQLFnFU63n81QIGxwwNhoAU6KkNmZct7LYtiMoQjlg7YXLqjzR5KRcHYcPCQg',name:'realme P4X Smartphone',price:15898,discription:'realme P4X Smartphone 6.72 inch 144Hz Display 7000mAh Titan Bettery 45W Fast Charge 6GB RAM 128GB ROM Dimensity 7400 Ultra 5G Chipset IP64 Waterproof Dual SIM (Matte Sliver)'})} className="text-sm font-medium px-2 cursor-pointer min-h-[36px] w-full  bg-gray-900 active:bg-white active:text-black text-white tracking-wide ml-auto outline-0 border-0 rounded-sm">Add to cart</button>
            </div>
          </div>
        </div>

        <div className="bg-white flex flex-col overflow-hidden hover:shadow-md transition-all">
          <div className="w-full bg-gray-50">
            <Link to ={`/product/${121}`} href="javascript:void(0)" className="block">
              <img src="https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSZo52um21Mi6oVgeFQaJCmYPh0C4NRAijWrLwQPFVVdVgPRWmoKekKZ5iGDph9lro0CnEGjVNTsX6TW2nrwhV8cV6K4h8B2YtTEJmJoIfSXAV7pS9GihJc2A" alt="Product 2"
                className="w-full object-cover object-top aspect-[260/307]" />
            </Link>
          </div>
          <div className="p-2 flex-1 flex flex-col">
            <div className="flex-1">
              <a href="javascript:void(0)" className="block border-0 outline-0">
                <h5 className="text-sm sm:text-base font-semibold text-slate-900 truncate">Vivo V60</h5>
              </a>
              <p className="text-sm mt-1 text-slate-600 truncate">128 GB, 8 GB RAM,</p>
              <div className="flex flex-wrap justify-between gap-2 mt-3">
                <div className="flex gap-2">
                  <h6 className="text-sm sm:text-base font-bold text-slate-900">₹36,999.00</h6>
                  <h6 className="text-sm sm:text-base text-slate-600"><strike>₹37,999.00</strike></h6>
                </div>
                <div className="flex items-center gap-0.5">
                  <svg className="w-[14px] h-[14px] fill-blue-600" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                  </svg>
                  <svg className="w-[14px] h-[14px] fill-blue-600" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                  </svg>
                  <svg className="w-[14px] h-[14px] fill-blue-600" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                  </svg>
                  <svg className="w-[14px] h-[14px] fill-[#CED5D8]" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                  </svg>
                  <svg className="w-[14px] h-[14px] fill-[#CED5D8]" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 mt-4">
              <div
                className="bg-pink-200 hover:bg-pink-300 w-12 h-9 flex items-center justify-center rounded-sm cursor-pointer" title="Wishlist">
                <svg  onClick={()=>addToWishlist({id:22, img:'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSZo52um21Mi6oVgeFQaJCmYPh0C4NRAijWrLwQPFVVdVgPRWmoKekKZ5iGDph9lro0CnEGjVNTsX6TW2nrwhV8cV6K4h8B2YtTEJmJoIfSXAV7pS9GihJc2A',name:'Vivo V60',price:36999,discription:'Vivo V60 5G (Mist Gray, 8GB RAM, 128GB Storage) with No Cost EMI/Additional Exchange Offers'})} xmlns="http://www.w3.org/2000/svg" width="16px" className="fill-pink-600 inline-block" viewBox="0 0 64 64">
                  <path
                    d="M45.5 4A18.53 18.53 0 0 0 32 9.86 18.5 18.5 0 0 0 0 22.5C0 40.92 29.71 59 31 59.71a2 2 0 0 0 2.06 0C34.29 59 64 40.92 64 22.5A18.52 18.52 0 0 0 45.5 4ZM32 55.64C26.83 52.34 4 36.92 4 22.5a14.5 14.5 0 0 1 26.36-8.33 2 2 0 0 0 3.27 0A14.5 14.5 0 0 1 60 22.5c0 14.41-22.83 29.83-28 33.14Z"
                    data-original="#000000"></path>
                </svg>
              </div>
              <button type="button"  onClick={()=>addTocart({id:22, img:'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSZo52um21Mi6oVgeFQaJCmYPh0C4NRAijWrLwQPFVVdVgPRWmoKekKZ5iGDph9lro0CnEGjVNTsX6TW2nrwhV8cV6K4h8B2YtTEJmJoIfSXAV7pS9GihJc2A',name:'Vivo V60',price:36999,discription:'Vivo V60 5G (Mist Gray, 8GB RAM, 128GB Storage) with No Cost EMI/Additional Exchange Offers'})} className="text-sm font-medium px-2 cursor-pointer min-h-[36px] w-full  bg-gray-900 active:bg-white active:text-black text-white tracking-wide ml-auto outline-0 border-0 rounded-sm">Add to cart</button>
            </div>
          </div>
        </div>

        <div className="bg-white flex flex-col overflow-hidden hover:shadow-md transition-all">
          <div className="w-full bg-gray-50">
            <Link to ={`/product/${122}`} href="javascript:void(0)" className="block">
              <img src="https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRYVPIlnqTKEwrUFhROpKPVv_OIOt8akjNJgieRDnIO0Mw5SkBc0Lbm6GQ8Tii-pWZcXSRSGlw5Sbozn0kxjfHlILeSsvDbYuYs9nu_bf7AedtgiPQK6yuENR3j" alt="Product 3"
                className="w-full object-cover object-top aspect-[260/307]" />
            </Link>
          </div>
          <div className="p-2 flex-1 flex flex-col">
            <div className="flex-1">
              <a href="javascript:void(0)" className="block border-0 outline-0">
                <h5 className="text-sm sm:text-base font-semibold text-slate-900 truncate">iPhone 17 Pro</h5>
              </a>
              <p className="text-sm mt-1 text-slate-600 truncate">Built for Apple Intelligence</p>
              <div className="flex flex-wrap justify-between gap-2 mt-3">
                <div className="flex gap-2">
                  <h6 className="text-sm sm:text-base font-bold text-slate-900">₹1,32,500</h6>
                  <h6 className="text-sm sm:text-base text-slate-600"><strike>₹1,34,900</strike></h6>
                </div>
                <div className="flex items-center gap-0.5">
                  <svg className="w-[14px] h-[14px] fill-blue-600" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                  </svg>
                  <svg className="w-[14px] h-[14px] fill-blue-600" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                  </svg>
                  <svg className="w-[14px] h-[14px] fill-blue-600" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                  </svg>
                  <svg className="w-[14px] h-[14px] fill-[#CED5D8]" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                  </svg>
                  <svg className="w-[14px] h-[14px] fill-[#CED5D8]" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 mt-4">
              <div
                className="bg-pink-200 hover:bg-pink-300 w-12 h-9 flex items-center justify-center rounded-sm cursor-pointer" title="Wishlist">
                <svg onClick={()=>addToWishlist({id:23, img:'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRYVPIlnqTKEwrUFhROpKPVv_OIOt8akjNJgieRDnIO0Mw5SkBc0Lbm6GQ8Tii-pWZcXSRSGlw5Sbozn0kxjfHlILeSsvDbYuYs9nu_bf7AedtgiPQK6yuENR3j',name:'iPhone 17 Pro',price:'1,32,500',discription:'iPhone 17 Pro 1 TB: 15.93 cm (6.3″) Display with Promotion up to 120Hz, A19 Pro Chip, Breakthrough Battery Life, Pro Fusion Camera System with Center Stage Front Camera; Cosmic Orange'})} xmlns="http://www.w3.org/2000/svg" width="16px" className="fill-pink-600 inline-block" viewBox="0 0 64 64">
                  <path
                    d="M45.5 4A18.53 18.53 0 0 0 32 9.86 18.5 18.5 0 0 0 0 22.5C0 40.92 29.71 59 31 59.71a2 2 0 0 0 2.06 0C34.29 59 64 40.92 64 22.5A18.52 18.52 0 0 0 45.5 4ZM32 55.64C26.83 52.34 4 36.92 4 22.5a14.5 14.5 0 0 1 26.36-8.33 2 2 0 0 0 3.27 0A14.5 14.5 0 0 1 60 22.5c0 14.41-22.83 29.83-28 33.14Z"
                    data-original="#000000"></path>
                </svg>
              </div>
              <button type="button" onClick={()=>addTocart({id:23, img:'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRYVPIlnqTKEwrUFhROpKPVv_OIOt8akjNJgieRDnIO0Mw5SkBc0Lbm6GQ8Tii-pWZcXSRSGlw5Sbozn0kxjfHlILeSsvDbYuYs9nu_bf7AedtgiPQK6yuENR3j',name:'iPhone 17 Pro',price:'1,32,500',discription:'iPhone 17 Pro 1 TB: 15.93 cm (6.3″) Display with Promotion up to 120Hz, A19 Pro Chip, Breakthrough Battery Life, Pro Fusion Camera System with Center Stage Front Camera; Cosmic Orange'})} className="text-sm font-medium px-2 cursor-pointer min-h-[36px] w-full  bg-gray-900 active:bg-white active:text-black text-white tracking-wide ml-auto outline-0 border-0 rounded-sm">Add to cart</button>
            </div>
          </div>
        </div>

        <div className="bg-white flex flex-col overflow-hidden hover:shadow-md transition-all">
          <div className="w-full bg-gray-50">
            <Link to ={`/product/${123}`}  href="javascript:void(0)" className="block">
              <img src="https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcR4P22Mi2O3-977AM_zUEOiqZtShqD5RhPdGIbjbXr1oKUzflPNDbl2Vvuks_RZJh-1iCOeRRWMy__7T9yvbbjdnZe5jSwU8-LFw4zV9lOMPqoR3jfxjTVmqw" alt="Product 3"
                className="w-full object-cover object-top aspect-[260/307]" />
            </Link>
          </div>
          <div className="p-2 flex-1 flex flex-col">
            <div className="flex-1">
              <a href="javascript:void(0)" className="block border-0 outline-0">
                <h5 className="text-sm sm:text-base font-semibold text-slate-900 truncate">Motorola Edge 60 Pro</h5>
              </a>
              <p className="text-sm mt-1 text-slate-600 truncate">12GB RAM,256GB Storage</p>
              <div className="flex flex-wrap justify-between gap-2 mt-3">
                <div className="flex gap-2">
                  <h6 className="text-sm sm:text-base font-bold text-slate-900">₹31,999</h6>
                  <h6 className="text-sm sm:text-base text-slate-600"><strike>₹33,999</strike></h6>
                </div>
                <div className="flex items-center gap-0.5">
                  <svg className="w-[14px] h-[14px] fill-blue-600" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                  </svg>
                  <svg className="w-[14px] h-[14px] fill-blue-600" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                  </svg>
                  <svg className="w-[14px] h-[14px] fill-blue-600" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                  </svg>
                  <svg className="w-[14px] h-[14px] fill-[#CED5D8]" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                  </svg>
                  <svg className="w-[14px] h-[14px] fill-[#CED5D8]" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 mt-4">
              <div
                className="bg-pink-200 hover:bg-pink-300 w-12 h-9 flex items-center justify-center rounded-sm cursor-pointer" title="Wishlist">
                <svg onClick={()=>addToWishlist({id:24, img:'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcR4P22Mi2O3-977AM_zUEOiqZtShqD5RhPdGIbjbXr1oKUzflPNDbl2Vvuks_RZJh-1iCOeRRWMy__7T9yvbbjdnZe5jSwU8-LFw4zV9lOMPqoR3jfxjTVmqw',name:'Motorola Edge 60 Pro',price:31999,discription:'Motorola Edge 60 Pro 5G (Pantone Shadow, 8GB RAM, 256GB Storage)'})} xmlns="http://www.w3.org/2000/svg" width="16px" className="fill-pink-600 inline-block" viewBox="0 0 64 64">
                  <path
                    d="M45.5 4A18.53 18.53 0 0 0 32 9.86 18.5 18.5 0 0 0 0 22.5C0 40.92 29.71 59 31 59.71a2 2 0 0 0 2.06 0C34.29 59 64 40.92 64 22.5A18.52 18.52 0 0 0 45.5 4ZM32 55.64C26.83 52.34 4 36.92 4 22.5a14.5 14.5 0 0 1 26.36-8.33 2 2 0 0 0 3.27 0A14.5 14.5 0 0 1 60 22.5c0 14.41-22.83 29.83-28 33.14Z"
                    data-original="#000000"></path>
                </svg>
              </div>
              <button type="button"  onClick={()=>addTocart({id:24, img:'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcR4P22Mi2O3-977AM_zUEOiqZtShqD5RhPdGIbjbXr1oKUzflPNDbl2Vvuks_RZJh-1iCOeRRWMy__7T9yvbbjdnZe5jSwU8-LFw4zV9lOMPqoR3jfxjTVmqw',name:'Motorola Edge 60 Pro',price:31999,discription:'Motorola Edge 60 Pro 5G (Pantone Shadow, 8GB RAM, 256GB Storage)'})} className="text-sm font-medium px-2 cursor-pointer min-h-[36px] w-full  bg-gray-900 active:bg-white active:text-black text-white tracking-wide ml-auto outline-0 border-0 rounded-sm">Add to cart</button>
            </div>
          </div>
        </div>

        <div className="bg-white flex flex-col overflow-hidden hover:shadow-md transition-all">
          <div className="w-full bg-gray-50">
            <Link to ={`/product/${124}`}  href="javascript:void(0)" className="block">
              <img src="https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcShmOmZdpc1KCmOsaGEAaLj3tLUx_vR5qkNYCs5dngH8hCU3LS_vRrq0_jPMTlbGB-9OtCV82Wb8vcT5ShHgI2gUcDxchZoY3QyjknZTs8XdiFxdzsa3KMWGQ" alt="Product 3"
                className="w-full object-cover object-top aspect-[260/307]" />
            </Link>
          </div>
          <div className="p-2 flex-1 flex flex-col">
            <div className="flex-1">
              <a href="javascript:void(0)" className="block border-0 outline-0">
                <h5 className="text-sm sm:text-base font-semibold text-slate-900 truncate">Oppo K13x 5G</h5>
              </a>
              <p className="text-sm mt-1 text-slate-600 truncate"> 128 GB, 6 GB RAM</p>
              <div className="flex flex-wrap justify-between gap-2 mt-3">
                <div className="flex gap-2">
                  <h6 className="text-sm sm:text-base font-bold text-slate-900">₹13,998.00</h6>
                  <h6 className="text-sm sm:text-base text-slate-600"><strike>₹14,998.00</strike></h6>
                </div>
                <div className="flex items-center gap-0.5">
                  <svg className="w-[14px] h-[14px] fill-blue-600" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                  </svg>
                  <svg className="w-[14px] h-[14px] fill-blue-600" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                  </svg>
                  <svg className="w-[14px] h-[14px] fill-blue-600" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                  </svg>
                  <svg className="w-[14px] h-[14px] fill-[#CED5D8]" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                  </svg>
                  <svg className="w-[14px] h-[14px] fill-[#CED5D8]" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 mt-4">
              <div
                className="bg-pink-200 hover:bg-pink-300 w-12 h-9 flex items-center justify-center rounded-sm cursor-pointer" title="Wishlist">
                <svg onClick={()=>addToWishlist({id:25, img:'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcShmOmZdpc1KCmOsaGEAaLj3tLUx_vR5qkNYCs5dngH8hCU3LS_vRrq0_jPMTlbGB-9OtCV82Wb8vcT5ShHgI2gUcDxchZoY3QyjknZTs8XdiFxdzsa3KMWGQ',name:'Oppo K13x 5G',price:13998,discription:'OPPO K13x 5G 6000mAh and 45W SUPERVOOC Charger & AI (Midnight Violet, 128 GB) (8 GB RAM)'})} xmlns="http://www.w3.org/2000/svg" width="16px" className="fill-pink-600 inline-block" viewBox="0 0 64 64">
                  <path
                    d="M45.5 4A18.53 18.53 0 0 0 32 9.86 18.5 18.5 0 0 0 0 22.5C0 40.92 29.71 59 31 59.71a2 2 0 0 0 2.06 0C34.29 59 64 40.92 64 22.5A18.52 18.52 0 0 0 45.5 4ZM32 55.64C26.83 52.34 4 36.92 4 22.5a14.5 14.5 0 0 1 26.36-8.33 2 2 0 0 0 3.27 0A14.5 14.5 0 0 1 60 22.5c0 14.41-22.83 29.83-28 33.14Z"
                    data-original="#000000"></path>
                </svg>
              </div>
              <button type="button" onClick={()=>addTocart({id:25, img:'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcShmOmZdpc1KCmOsaGEAaLj3tLUx_vR5qkNYCs5dngH8hCU3LS_vRrq0_jPMTlbGB-9OtCV82Wb8vcT5ShHgI2gUcDxchZoY3QyjknZTs8XdiFxdzsa3KMWGQ',name:'Oppo K13x 5G',price:13998,discription:'OPPO K13x 5G 6000mAh and 45W SUPERVOOC Charger & AI (Midnight Violet, 128 GB) (8 GB RAM)'})} className="text-sm font-medium px-2 cursor-pointer min-h-[36px] w-full  bg-gray-900 active:bg-white active:text-black text-white tracking-wide ml-auto outline-0 border-0 rounded-sm">Add to cart</button>
            </div>
          </div>
        </div>

        <div className="bg-white flex flex-col overflow-hidden hover:shadow-md transition-all">
          <div className="w-full bg-gray-50">
            <Link to ={`/product/${125}`}  href="javascript:void(0)" className="block">
              <img src="https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRBmnY17oqgPT9smm5wpqFFbAqGRJZplUG1cYamIO5yZ4dc8beB7zSYCN3H-K6W0dHwM-SFt_pr2DDrhb5p9FQVVrUMlBTOAPh5Xoj67G0n2NoEh1AoCkvw8Q" alt="Product 3"
                className="w-full object-cover object-top aspect-[260/307]" />
            </Link>
          </div>
          <div className="p-2 flex-1 flex flex-col">
            <div className="flex-1">
              <a href="javascript:void(0)" className="block border-0 outline-0">
                <h5 className="text-sm sm:text-base font-semibold text-slate-900 truncate">Redmi Note 14 SE 5G</h5>
              </a>
              <p className="text-sm mt-1 text-slate-600 truncate">128 GB, 6 GB RAM</p>
              <div className="flex flex-wrap justify-between gap-2 mt-3">
                <div className="flex gap-2">
                  <h6 className="text-sm sm:text-base font-bold text-slate-900">₹16,499</h6>
                  <h6 className="text-sm sm:text-base text-slate-600"><strike>₹17,499</strike></h6>
                </div>
                <div className="flex items-center gap-0.5">
                  <svg className="w-[14px] h-[14px] fill-blue-600" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                  </svg>
                  <svg className="w-[14px] h-[14px] fill-blue-600" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                  </svg>
                  <svg className="w-[14px] h-[14px] fill-blue-600" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                  </svg>
                  <svg className="w-[14px] h-[14px] fill-[#CED5D8]" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                  </svg>
                  <svg className="w-[14px] h-[14px] fill-[#CED5D8]" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 mt-4">
              <div
                className="bg-pink-200 hover:bg-pink-300 w-12 h-9 flex items-center justify-center rounded-sm cursor-pointer" title="Wishlist">
                <svg onClick={()=>addToWishlist({id:26, img:'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRBmnY17oqgPT9smm5wpqFFbAqGRJZplUG1cYamIO5yZ4dc8beB7zSYCN3H-K6W0dHwM-SFt_pr2DDrhb5p9FQVVrUMlBTOAPh5Xoj67G0n2NoEh1AoCkvw8Q',name:'Redmi Note 14 SE 5G',price:16499,discription:'REDMI 15 5G Frosted White 6GB + 128GB | Segments Largest 7000mAhA Battery | Segments Largest Display 17.53cm(6.9) Up to 144Hz | Snapdragon 6s Gen 3 | 18W Reverse Charging | 50MP AI Dual Camera'})} xmlns="http://www.w3.org/2000/svg" width="16px" className="fill-pink-600 inline-block" viewBox="0 0 64 64">
                  <path
                    d="M45.5 4A18.53 18.53 0 0 0 32 9.86 18.5 18.5 0 0 0 0 22.5C0 40.92 29.71 59 31 59.71a2 2 0 0 0 2.06 0C34.29 59 64 40.92 64 22.5A18.52 18.52 0 0 0 45.5 4ZM32 55.64C26.83 52.34 4 36.92 4 22.5a14.5 14.5 0 0 1 26.36-8.33 2 2 0 0 0 3.27 0A14.5 14.5 0 0 1 60 22.5c0 14.41-22.83 29.83-28 33.14Z"
                    data-original="#000000"></path>
                </svg>
              </div>
              <button type="button" onClick={()=>addTocart({id:26, img:'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRBmnY17oqgPT9smm5wpqFFbAqGRJZplUG1cYamIO5yZ4dc8beB7zSYCN3H-K6W0dHwM-SFt_pr2DDrhb5p9FQVVrUMlBTOAPh5Xoj67G0n2NoEh1AoCkvw8Q',name:'Redmi Note 14 SE 5G',price:16499,discription:'REDMI 15 5G Frosted White 6GB + 128GB | Segments Largest 7000mAhA Battery | Segments Largest Display 17.53cm(6.9) Up to 144Hz | Snapdragon 6s Gen 3 | 18W Reverse Charging | 50MP AI Dual Camera'})} className="text-sm font-medium px-2 cursor-pointer min-h-[36px] w-full bg-gray-900 active:bg-white active:text-black text-white tracking-wide ml-auto outline-0 border-0 rounded-sm">Add to cart</button>
            </div>
          </div>
        </div>

        <div className="bg-white flex flex-col overflow-hidden hover:shadow-md transition-all">
          <div className="w-full bg-gray-50">
            <Link to ={`/product/${126}`}  href="javascript:void(0)" className="block">
              <img src="https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQTnZU8cWFpMgEzOu4-gukKEBuFun5B2Bz0tSkrm2FFKOJZVWZU5n0Ix7714NGsr3_fk9kayoN0SS1MZPlaO7AN8Ve3wi9wBhhB1SqQ3fL40OA4YmOghgEG" alt="Product 3"
                className="w-full object-cover object-top aspect-[260/307]" />
            </Link>
          </div>
          <div className="p-2 flex-1 flex flex-col">
            <div className="flex-1">
              <a href="javascript:void(0)" className="block border-0 outline-0">
                <h5 className="text-sm sm:text-base font-semibold text-slate-900 truncate">Vivo T4 Lite 5G</h5>
              </a>
              <p className="text-sm mt-1 text-slate-600 truncate">4GB RAM 64GB STORAGE</p>
              <div className="flex flex-wrap justify-between gap-2 mt-3">
                <div className="flex gap-2">
                  <h6 className="text-sm sm:text-base font-bold text-slate-900">₹12,999</h6>
                  <h6 className="text-sm sm:text-base text-slate-600"><strike>₹13,999</strike></h6>
                </div>
                <div className="flex items-center gap-0.5">
                  <svg className="w-[14px] h-[14px] fill-blue-600" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                  </svg>
                  <svg className="w-[14px] h-[14px] fill-blue-600" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                  </svg>
                  <svg className="w-[14px] h-[14px] fill-blue-600" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                  </svg>
                  <svg className="w-[14px] h-[14px] fill-[#CED5D8]" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                  </svg>
                  <svg className="w-[14px] h-[14px] fill-[#CED5D8]" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 mt-4">
              <div
                className="bg-pink-200 hover:bg-pink-300 w-12 h-9 flex items-center justify-center rounded-sm cursor-pointer" title="Wishlist">
                <svg onClick={()=>addToWishlist({id:27, img:'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQTnZU8cWFpMgEzOu4-gukKEBuFun5B2Bz0tSkrm2FFKOJZVWZU5n0Ix7714NGsr3_fk9kayoN0SS1MZPlaO7AN8Ve3wi9wBhhB1SqQ3fL40OA4YmOghgEG',name:'Vivo T4 Lite 5G',price:12999,discription:'vivo T4 Lite 5G Charger in The Box Prism Blue 64 GB 4 GB RAM'})} xmlns="http://www.w3.org/2000/svg" width="16px" className="fill-pink-600 inline-block" viewBox="0 0 64 64">
                  <path
                    d="M45.5 4A18.53 18.53 0 0 0 32 9.86 18.5 18.5 0 0 0 0 22.5C0 40.92 29.71 59 31 59.71a2 2 0 0 0 2.06 0C34.29 59 64 40.92 64 22.5A18.52 18.52 0 0 0 45.5 4ZM32 55.64C26.83 52.34 4 36.92 4 22.5a14.5 14.5 0 0 1 26.36-8.33 2 2 0 0 0 3.27 0A14.5 14.5 0 0 1 60 22.5c0 14.41-22.83 29.83-28 33.14Z"
                    data-original="#000000"></path>
                </svg>
              </div>
              <button type="button" onClick={()=>addTocart({id:27, img:'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQTnZU8cWFpMgEzOu4-gukKEBuFun5B2Bz0tSkrm2FFKOJZVWZU5n0Ix7714NGsr3_fk9kayoN0SS1MZPlaO7AN8Ve3wi9wBhhB1SqQ3fL40OA4YmOghgEG',name:'Vivo T4 Lite 5G',price:12999,discription:'vivo T4 Lite 5G Charger in The Box Prism Blue 64 GB 4 GB RAM'})} className="text-sm font-medium px-2 cursor-pointer min-h-[36px] w-full bg-gray-900 active:bg-white active:text-black text-white tracking-wide ml-auto outline-0 border-0 rounded-sm">Add to cart</button>
            </div>
          </div>
        </div>

        <div className="bg-white flex flex-col overflow-hidden hover:shadow-md transition-all">
          <div className="w-full bg-gray-50">
            <Link to ={`/product/${127}`}  href="javascript:void(0)" className="block">
              <img src="https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQFjyz-fQFFwgR_RfU9e-Gsr3XGRVFX1mXHPtq9fjYg-tETwD_KopR-BRtB3hF1O2EPxeu8od3Tw62YKMqF09Odp6msCAwc5g" alt="Product 3"
                className="w-full object-cover object-top aspect-[260/307]" />
            </Link>
          </div>
          <div className="p-2 flex-1 flex flex-col">
            <div className="flex-1">
              <a href="javascript:void(0)" className="block border-0 outline-0">
                <h5 className="text-sm sm:text-base font-semibold text-slate-900 truncate">Realme Narzo 80 Lite 5G</h5>
              </a>
              <p className="text-sm mt-1 text-slate-600 truncate">4GB RAM,128GB STORAGE</p>
              <div className="flex flex-wrap justify-between gap-2 mt-3">
                <div className="flex gap-2">
                  <h6 className="text-sm sm:text-base font-bold text-slate-900">₹12,878</h6>
                  <h6 className="text-sm sm:text-base text-slate-600"><strike>₹14,000</strike></h6>
                </div>
                <div className="flex items-center gap-0.5">
                  <svg className="w-[14px] h-[14px] fill-blue-600" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                  </svg>
                  <svg className="w-[14px] h-[14px] fill-blue-600" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                  </svg>
                  <svg className="w-[14px] h-[14px] fill-blue-600" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                  </svg>
                  <svg className="w-[14px] h-[14px] fill-[#CED5D8]" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                  </svg>
                  <svg className="w-[14px] h-[14px] fill-[#CED5D8]" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 mt-4">
              <div
                className="bg-pink-200 hover:bg-pink-300 w-12 h-9 flex items-center justify-center rounded-sm cursor-pointer" title="Wishlist">
                <svg  onClick={()=>addToWishlist({id:28, img:'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcTic04ucX1I-xT50rFc1vu6-H0RbrOmI7qg6bBtyDLAFeRJ_ofTZQG5RPat2ahwiCgnXNUdeLt-v6UUt3Uqcahyc6f40jGxbfWy-3k4YBPXDdA99Swnu-Jl&usqp=CAc',name:'Realme Narzo 80 Lite 5G',price:12878,discription:'realme NARZO 90x 5G (Nitro Blue,6GB+128GB) | 7000mAh + 60W Biggest Battery & Fastest Charging in The Segment* | 144Hz Bright Display | Sony 50MP AI Rear Camera | AI Assist | 400% Ultra Boom Speaker'})}  xmlns="http://www.w3.org/2000/svg" width="16px" className="fill-pink-600 inline-block" viewBox="0 0 64 64">
                  <path
                    d="M45.5 4A18.53 18.53 0 0 0 32 9.86 18.5 18.5 0 0 0 0 22.5C0 40.92 29.71 59 31 59.71a2 2 0 0 0 2.06 0C34.29 59 64 40.92 64 22.5A18.52 18.52 0 0 0 45.5 4ZM32 55.64C26.83 52.34 4 36.92 4 22.5a14.5 14.5 0 0 1 26.36-8.33 2 2 0 0 0 3.27 0A14.5 14.5 0 0 1 60 22.5c0 14.41-22.83 29.83-28 33.14Z"
                    data-original="#000000"></path>
                </svg>
              </div>
              <button type="button" onClick={()=>addTocart({id:28, img:'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcTic04ucX1I-xT50rFc1vu6-H0RbrOmI7qg6bBtyDLAFeRJ_ofTZQG5RPat2ahwiCgnXNUdeLt-v6UUt3Uqcahyc6f40jGxbfWy-3k4YBPXDdA99Swnu-Jl&usqp=CAc',name:'Realme Narzo 80 Lite 5G',price:12878,discription:'realme NARZO 90x 5G (Nitro Blue,6GB+128GB) | 7000mAh + 60W Biggest Battery & Fastest Charging in The Segment* | 144Hz Bright Display | Sony 50MP AI Rear Camera | AI Assist | 400% Ultra Boom Speaker'})} className="text-sm font-medium px-2 cursor-pointer min-h-[36px] w-full bg-gray-900 active:bg-white active:text-black text-white tracking-wide ml-auto outline-0 border-0 rounded-sm">Add to cart</button>
            </div>
          </div>
        </div>
      </div>
    </div>




    </div>
  )
}

export default Product