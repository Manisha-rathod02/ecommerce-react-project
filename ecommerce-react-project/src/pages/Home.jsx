import React from 'react'
import { Link, } from 'react-router-dom'
import products from '../data.js/products';

import { useNavigate } from 'react-router-dom';


const Home = ({addTocart,addToWishlist,products}) => {
  
 const  navigate =useNavigate();


  

  return (
    <div>
      <div>
      <img className='w-full lg:h-100 sm:h-75 md:h-83 ' src="https://img.freepik.com/premium-psd/laptop-sale-banner-design-template_987701-2737.jpg?semt=ais_hybrid&w=740&q=80" 
      alt="" />

     
      </div>
      {/* <video src="https://cdn.dribbble.com/userupload/44686127/file/1263529a67063ff8d19ba5dda0f8e324.mp4"></video> */}
       {/* {products.map((p)=>(
        <div key={p.id}>
          
          <img src={p.img} alt onClick={()=>navigate(`/product/${p.id}`)} />
          
        
        </div>
       ))} */}

      <div className="bg-sky-100 p-4">
        <div className="mx-auto lg:max-w-7xl md:max-w-4xl sm:max-w-xl max-sm:max-w-sm">
          <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 mb-6 sm:mb-8">Premium Laptop And Smartphone </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 max-xl:gap-4 gap-6">
            <div className="bg-white shadow-sm border border-gray-200 rounded-lg p-3">
              <Link to ={`product/100`} href="javascript:void(0)" className="block">
                
                <div className="aspect-[12/11] bg-gray-100 rounded-lg p-4">
                  <img src='https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSfISgDTYHYQZZB6hrhBsGSK61zxga1MMTUh7Rwxo13CMZ5go9RJUW2nHA0pRWaU9v0-8HdFAocCkyYcVkSnUl58yPU8k-SENHl7IpqOR-9qSLpgMzXGOBPO7Y' alt="Product 1"
                    className="w-full h-full object-contain" />
                   
                </div>

                <div className="flex gap-2 mt-4">
                  <h5 className="text-base font-semibold text-slate-900">Apple iPhone 17 Pro Max</h5>
                  <h6 className="text-base text-slate-900 font-bold ml-auto">₹2,29900.00</h6>
                </div>
                <p className="text-slate-600 text-[13px] mt-2">Your new iPhone 17 Pro Max.
Just the way you want it.</p>
               </Link>
              <div className="flex items-center gap-2 mt-6">
                <div onClick={()=>addToWishlist({id:1,img:"https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSfISgDTYHYQZZB6hrhBsGSK61zxga1MMTUh7Rwxo13CMZ5go9RJUW2nHA0pRWaU9v0-8HdFAocCkyYcVkSnUl58yPU8k-SENHl7IpqOR-9qSLpgMzXGOBPO7Y" ,name:"Apple iPhone 17 Pro Max",price:229900,discription:'iPhone 17 Pro Max 2 TB: 17.42 cm (6.9″) Display with Promotion, A19 Pro Chip, Best Battery Life in Any iPhone Ever, Pro Fusion Camera System, Center Stage Front Camera; Cosmic Orange'})}
                  className="bg-pink-200 hover:bg-pink-300 w-12 h-9 flex items-center justify-center rounded-lg cursor-pointer" title="Wishlist">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16px" className="fill-pink-600 inline-block " viewBox="0 0 64 64">
                    <path
                      d="M45.5 4A18.53 18.53 0 0 0 32 9.86 18.5 18.5 0 0 0 0 22.5C0 40.92 29.71 59 31 59.71a2 2 0 0 0 2.06 0C34.29 59 64 40.92 64 22.5A18.52 18.52 0 0 0 45.5 4ZM32 55.64C26.83 52.34 4 36.92 4 22.5a14.5 14.5 0 0 1 26.36-8.33 2 2 0 0 0 3.27 0A14.5 14.5 0 0 1 60 22.5c0 14.41-22.83 29.83-28 33.14Z"
                      data-original="#000000"></path>
                  </svg>
                </div>
                <button type="button" onClick={()=>addTocart({ id:1,img:"https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSfISgDTYHYQZZB6hrhBsGSK61zxga1MMTUh7Rwxo13CMZ5go9RJUW2nHA0pRWaU9v0-8HdFAocCkyYcVkSnUl58yPU8k-SENHl7IpqOR-9qSLpgMzXGOBPO7Y" ,name:"Apple iPhone 17 Pro Max",price:229900,discription: 'iPhone 17 Pro Max 2 TB: 17.42 cm (6.9″) Display with Promotion, A19 Pro Chip, Best Battery Life in Any iPhone Ever, Pro Fusion Camera System, Center Stage Front Camera; Cosmic Orange' })} className="text-sm px-2 py-2 font-medium cursor-pointer w-full bg-gray-900 hover:bg-gray-900 text-white tracking-wide ml-auto outline-none border-none rounded-lg active:bg-white active:text-black ">Add to cart</button>
              </div>
            </div>

            <div className="bg-white shadow-sm border border-gray-200 rounded-lg p-3">
               <Link to ={'/product/101'} href="javascript:void(0)" className="block">
                <div className="aspect-[12/11] bg-gray-100 rounded-lg p-4">
                  <img src="https://m.media-amazon.com/images/I/71PHl2RQHBL._AC_SX208_CB1169409_QL70_.jpg" alt="Product 2"
                    className="w-full h-full object-contain" />
                </div>

                <div className="flex gap-2 mt-4">
                  <h5 className="text-base font-semibold text-slate-900">ASUS Zenbook 14</h5>
                  <h6 className="text-base text-slate-900 font-bold ml-auto">₹1,14,990</h6>
                </div>
                <p className="text-slate-600 text-[13px] mt-2">Intel Core Ultra 7 (Series 2), Intel Arc iGPU,32GB,1TB,3K OLED Touch Screen,14",Windows 11,M365 </p>
              </Link>
              <div className="flex items-center gap-2 mt-6">
                <div
                  className="bg-pink-200 hover:bg-pink-300 w-12 h-9 flex items-center justify-center rounded-lg cursor-pointer" title="Wishlist">
                  <svg  onClick={()=>(addToWishlist({id:2,img:'https://m.media-amazon.com/images/I/71PHl2RQHBL._AC_SX208_CB1169409_QL70_.jpg',name:'ASUS Zenbook 14',price:114990 ,discription:'ASUS Zenbook 14, Smartchoice,AMD Ryzen AI 5 340, AI PC(AMD Radeon Graphics/16GB RAM/512GB SSD/3K OLED/14/120Hz/Windows 11/M365 Basic (1Year)*/Office Home 2024/Jade Black/1.2 Kg) UM3406KA-PP240WS'}))} xmlns="http://www.w3.org/2000/svg" width="16px" className="fill-pink-600 inline-block" viewBox="0 0 64 64">
                    <path
                      d="M45.5 4A18.53 18.53 0 0 0 32 9.86 18.5 18.5 0 0 0 0 22.5C0 40.92 29.71 59 31 59.71a2 2 0 0 0 2.06 0C34.29 59 64 40.92 64 22.5A18.52 18.52 0 0 0 45.5 4ZM32 55.64C26.83 52.34 4 36.92 4 22.5a14.5 14.5 0 0 1 26.36-8.33 2 2 0 0 0 3.27 0A14.5 14.5 0 0 1 60 22.5c0 14.41-22.83 29.83-28 33.14Z"
                      data-original="#000000"></path>
                  </svg>
                </div>
                <button type="button"
                onClick={()=>(addTocart({id:2,img:'https://m.media-amazon.com/images/I/71PHl2RQHBL._AC_SX208_CB1169409_QL70_.jpg',name:'ASUS Zenbook 14',price:114990 ,discription:'ASUS Zenbook 14, Smartchoice,AMD Ryzen AI 5 340, AI PC(AMD Radeon Graphics/16GB RAM/512GB SSD/3K OLED/14/120Hz/Windows 11/M365 Basic (1Year)*/Office Home 2024/Jade Black/1.2 Kg) UM3406KA-PP240WS'}))} className="text-sm px-2 py-2 font-medium cursor-pointer w-full bg-gray-900 text-white text-white tracking-wide ml-auto outline-none border-none rounded-lg active:bg-white active:text-black ">Add to cart</button>
              </div>
            </div>

            <div className="bg-white shadow-sm border border-gray-200 rounded-lg p-3">
               <Link to ={'/product/102'} href="javascript:void(0)" className="block">
                <div className="aspect-[12/11] bg-gray-100 rounded-lg p-4">
                  <img src="https://images-eu.ssl-images-amazon.com/images/I/71IsnCeaKCL._AC_UL165_SR165,165_.jpg" alt="Product 3"
                    className="w-full h-full object-contain" />
                </div>

                <div className="flex gap-2 mt-4">
                  <h5 className="text-base font-semibold text-slate-900">Lenovo Yoga Slim 7</h5>
                  <h6 className="text-base text-slate-900 font-bold ml-auto">₹1,09,990 </h6>
                </div>
                <p className="text-slate-600 text-[13px] mt-2">(Smartchoice) Intel Core Ultra 9 185H 14"(35.5cm) WUXGA-OLED Laptop (32GB RAM/1TB SSD/AI PC/Windows 11/Microsoft )</p>
              </Link>
              <div className="flex items-center gap-2 mt-6">
                <div
                  className="bg-pink-200 hover:bg-pink-300 w-12 h-9 flex items-center justify-center rounded-lg cursor-pointer" title="Wishlist">
                  <svg  onClick={()=>(addToWishlist({id:3,img:'https://images-eu.ssl-images-amazon.com/images/I/71IsnCeaKCL._AC_UL165_SR165,165_.jpg',name:'Lenovo Yoga Slim 7',price:109990, discription:'Lenovo Yoga Slim 7, Intel Core Ultra 5 125H, 16GB RAM, 512GB SSD, AI PC, WUXGA-OLED, 14"/35.5cm, Windows 11, Microsoft 365 Basic + Office 2024, Grey, 1.39Kg, 83CV00DFIN, AI Powered Laptop'}))} xmlns="http://www.w3.org/2000/svg" width="16px" className="fill-pink-600 inline-block" viewBox="0 0 64 64">
                    <path
                      d="M45.5 4A18.53 18.53 0 0 0 32 9.86 18.5 18.5 0 0 0 0 22.5C0 40.92 29.71 59 31 59.71a2 2 0 0 0 2.06 0C34.29 59 64 40.92 64 22.5A18.52 18.52 0 0 0 45.5 4ZM32 55.64C26.83 52.34 4 36.92 4 22.5a14.5 14.5 0 0 1 26.36-8.33 2 2 0 0 0 3.27 0A14.5 14.5 0 0 1 60 22.5c0 14.41-22.83 29.83-28 33.14Z"
                      data-original="#000000"></path>
                  </svg>
                </div>
                <button type="button"
                 onClick={()=>(addTocart({id:3,img:'https://images-eu.ssl-images-amazon.com/images/I/71IsnCeaKCL._AC_UL165_SR165,165_.jpg',name:'Lenovo Yoga Slim 7',price:109990, discription:'Lenovo Yoga Slim 7, Intel Core Ultra 5 125H, 16GB RAM, 512GB SSD, AI PC, WUXGA-OLED, 14"/35.5cm, Windows 11, Microsoft 365 Basic + Office 2024, Grey, 1.39Kg, 83CV00DFIN, AI Powered Laptop'}))} className="text-sm px-2 py-2 font-medium cursor-pointer w-full bg-gray-900 text-white  text-white tracking-wide ml-auto outline-none border-none rounded-lg active:bg-white active:text-black ">Add to cart</button>
              </div>
            </div>

            <div className="bg-white shadow-sm border border-gray-200 rounded-lg p-3">
             <Link to ={'/product/103'} href="javascript:void(0)" className="block">
                <div className="aspect-[12/11] bg-gray-100 rounded-lg p-4">
                  <img src="data:image/webp;base64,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" alt="Product 3"
                    className="w-full h-full object-contain" />
                </div>

                <div className="flex gap-2 mt-4">
                  <h5 className="text-base font-semibold text-slate-900">Samsung Galaxy Z Fold7 5G</h5>
                  <h6 className="text-base text-slate-900 font-bold ml-auto">₹1,86,999</h6>
                </div>
                <p className="text-slate-600 text-[13px] mt-2">1080 x 2520 pixels (Cover display)
Display Pixel Density
422 ppi (Cover display</p>
              </Link>
              <div className="flex items-center gap-2 mt-6">
                <div
                  className="bg-pink-200 hover:bg-pink-300 w-12 h-9 flex items-center justify-center rounded-lg cursor-pointer" title="Wishlist">
                  <svg onClick={()=>(addToWishlist( { id:4,img:'data:image/webp;base64,UklGRogOAABXRUJQVlA4IHwOAABwQgCdASqtAI8APk0ijUUioiGRzRa4KATEs4BpFNhbAQAsKNcp/of4c+bT2V7Uc4mI18x+/34D8vfjL92PjP8iP778nfxm+wj8f/mv+i/rf7b/lhzSAAP0D+0f77xFfID3d+xX+t9wD+S/1r/U/mx8Yf8nxSPsv/A9gL+af1//g/d58n//L/qPyq9zf0n/6vcN/nH9k/5P91/xnvd+yn0Xv2tPipYpIT7cuOwXomODbZpNcn6EFrVj/fP5VioLFiHwxmDbqfE9E9z4Fi8bfzMl4E461aJM9beGz3s40ngxtG7GQMBVflZigLQpZUV7h5ld9oVNjfn6RX+bwfFFKbfrWe4dB41uPGqkDHIAMnObUi37RcY07+35Ht9y/jims7lG1GhCefPwcLA7uOCbmSsT5i6rbrhSjz86rkMun70nnF5HgmwMh4PAqqdKXPYKEu3tpQHNEEM4j4xo6RfSLF5QWt2MHE4QqzOlTWp/7Dcc8NgEP5sgiOLdU2QjTzV6IU+zoHfwPLo3ifTUgj1/E6p5Y6GAJMfKYfsF5NVPvhChzrRKKJDG3uBS3oqaFPiYG5MriRfwsdaGeAVl2EZWrzT/ALLE82IeRbcW/4PWPbCkkpvZwT1zVVZhQ29ypxpmiNSEbHYWQZiPuLMvCXXu1e99qgmx7TFkP+N2x1wTjqQVrQfAtb2aQvoXr726Qcb3FEQtMtSSINB7S6axuVAA/v3WiY8p7sgyU8znLFHwuX/8IcxbNGv91E/BKjEyrjFDoY94ELqEvVlG6x3JgwXrwk+055b5vYDLfi2/8NO/MsNr5MDsAAXjY+eZxI/t++MXm4AoDbPtXeifcoKBq/IltssbUb84MiDd6mg8V57wG3POKkzlVDDT2BhmClE+zoDT5ez4IeJ2CawmK2SPZg9r1+Hg07H+hJCgCpMGvZQO5JJQfCCOTfjjCFIbdcq2IE6EXdzEKdbCkU1Bpl/TxcNTduD68fMKug8y1puFEH9ZefBvbVYO/jtDKqePlje2NfId3N8qr+QtzvwAI0mHUUY8WhBV1SfMk9z1RexSdnkjBnM8kdPejvH46dNOCAE6oXOVcY2tRHf7paPKX1qmxvc7NlX+NB2OBrT2sNdXYu31x0/k702fNB6SP3QLZo35npoOA1lu2eErAFA1mlnoiKDGP4LeP/qP1W4XNSW4LHC/gnC1FlfbZ5FVF0V4Hk7iNw+ahIIJfZufAvNEA9gze01BiKtNilVLvbvsHyMxPNcWN7S/0OrYFESwSyF5Xrcd933Q1rAyouLGL74MffbRs9eDKRmUX2kWw+fBNPpr7S8ZzPzvv8r7tykPQAcIIGLb8z6o+RYZPt3r2NPXEn5gFBYZrD2MawPyKCt0kz0ISR0zHJJLDDEbIi5Sg5x+Gg153O3aDSgPqoExSxCLbNKYn70J4TrHSaVrwIwAvfhcNts+bMTFgTDracN0ORuIzAD7G9shusG8Uzg/YrQgNHtAfbSkVU4WSyHB7ZduayVEv+pkn6v0VcCW8MWynTIw3Ss9keAbE+gKIGR4LBcTDYOhbOSKxNXrsouDV6h/f7sRYVo9nMShh7ZGPtpQzg/2B1OAHFHdUv3vl9LnmveCo1hubbFuzngQz3sozXSvBcDuhYoLfOcSbm73dWPutPwpTA8zM+x+BcKf3dLLmsNhyg+8jjnUNkmR+YN1tgz+bHV9M+jPrMNzHNUeM2cIlmVYrGtFReTYWG5nmFsUNSPAgWTfeG3lABwCpzDQR6qLhZDhByAr84jEToTpHnHaxHwPAJT3VgVPc2HIc8u3w5Z9O/gNYow7dVHjEGQ3+hPM8xgS/h2aAXMYYAdItjquEV8BcZa8w0J2hdqfE3aDx3MfWTNWDm0Gis1FfiajEA2aIIUTVn15Pz7NkryFt5IahE8yKrSwUUA5Sq/ivhUtiu78pU+g/auV4qqaj23SCXv86oALcUDnoTeOAdbr9qytvFhrLs/ZYwaG2nY3d4R2GNWFwv482ekZn1f9//kgfjPV8tNEUcM3eRy7A9Vs98IImiacILnykqM+9t8wi5KLf/E9qmdMFG2M4dk+eEea7JrIutA3OXJNXG5/9WmEKLy7IiGpTz5vXYFpJUP/yx3YROpTeSO8e75PxX09Lc//hWVImaNdEWSQaVAgmP9kEdAREHlYAoCbFl0Is2sZABeRQRGt/LlFyeUwM3wNQB2KB6crZRLCSU86hIVYD5rDNTDNDtl83G35FjbtrbzLJKNuzP5g93WNOHa8ZIUIErwd9QKgGY8324b5KgoCm24iuF0QiWLaxgdEX37uRK3l1EXtDT3KfIybOzvVG881WoO1Yq/6REI7aYyl5BdXgzBWczz/rXH4A4RdFiYcwWpGvGXW9EtwuOI1ap3WqZhtAOTSryDXteOM69bmdawLppGpEixHULhOHfmS5Rs9WRSD+hLn5DTcXzFsQ1yruoKKngkMeXFfuPzhGpqi9dBfylaAb+G5OgLx+56nGvAovqNgj+uISvxTUEyQjfCLwMhOOFO6MI2J+EwySq53oyuFxnXQaR4GKTQEawWmhFqNeZMPKcOOTZg0Fq2tbNr8cvVvPEQKlRKmIszqxuTCmn9vXuPFzBP7T7lG/BJzYq9QYf+5kXq8X9xSSRv8yIXSK2fajck0kAj+m+Es/CijTaJNbPaWcJK1ICck0SUj+SX5GSTVwiGP3jfZxfoQwU2vPFDdDDM8stmY0wKy/qUGNVw7IMJQxziEY7Pnh33i0yqEC0gKketgD8LhAFXNFRyxM6qojkPaJdxYJQIv497cz8LFZ9TbFBYH2NIfTIC8HIBAHIK3dc3/pULIFK4B8ybh7RcoyZWyCt/PyWEeaNcb314uVB6YqPiuD4WU7srPPvfeCKsWLKHjnaXxVsFCf0K6KOUoMt/Shnd1suwjho6AS/wHVjyY3qrwTNeOIvgJSPivxfbjvbszKCtWpwcYYZUPnYWD9uNVUVzbJ5Yf/Nsd5/caDBQaqcNx1jQKTFpmldMx+GI993S49TIKga7cGEa1t85bbbSyKtJfYJB7jZEZysuqjM0u/werZGcRP0j+c3nBeAyq3Tt/N/Tc5MP+dRqw3zEbebyv3kx3uioxy9tPh7dG1b4UAMRs+GTYN2Gqcvr1nDvKOpJQAFlb5Zd3T1DLSdlPrlORnQZux5ntHQBCpL5bX48+HXStwLiCaQRxeRQwP+39vSZ/Hee3/vI1ItEDq2ZZNG1XviwJtN0LniVcAAMp9DbRPISI7fc8ttFJsrSVGfW7G61csn20ApHgJ110q5fJrNtY060fJ/Gbq5iYtx4+5o3/z0zULR3fL9qGbI7rgUZDyenFOVKquiROmRKaiXJzznTWKf4YVpGQ01YLA3vd5iDIpRmD+0y+JcbT+BxQzV13vyPeolOqs3aXoagqdHy7C0QgCjju32zl038VUcvSFBxC1/3BDQBKcfEeWtGKGuEWKZ3k5cpZcjHn0RyBxj1EJ9S/RxXZO7Yq7f00AuJnc7tVUkWMM5FuKcudrX/8EoIKPCXPN86lETDc9npl8sBoJx7T/84bUehthCge7NuZyjQuRQPCwcj68+Bum19qc01vMifxyoydbXoMFSeGRGDUcWZe3oTrJt8kf2GuPlcUGrOgBTIKxe3bwfaQdPR0Qi0pM1/bUY6zXO7iNbk8eGzb0+mTN+F0bfVdOkqONcxflPqoo2LGi+UX29mfQiYtH0ZLTOWdAwsZJX/TaB3jj31cj+smKoSFYWbydEEUudGud2Nt360TT/H6x/HDIu9Jnc/h/K8Z0nvvotLvIXx53UMNeeYLs2yL+rpcGTGaK7z2ANDZxKHP/dOBO0flQr1EqaikM9ZyerwIXvC7H70RcoO37vEQzs6wabxe2hm5cxbS3Zve5Ofq6nbG+eUKNsF2aJvreZcslTYQI6xD6NJtfUVy+wL9pPPE3UEZYPGFygkn5NZf0c3YBBXOsuQ112+it13yZZ8AClfEq5aJhU3murVerLqMak4sWDcy1tzvR3Grfum6kEFoDbtfAvh5jsLaEv/PiJ23bbVWHxhc+tZO/2euttjhZLqB8yjM1vF3zmclYTkfGXaDlHmlm8DHEUlvnPFSzuTAEziMVBwkEAwhdjh3d7tz04d/IY+dV77KZF/3g4wvD8nF0Mhfbrg/MPNK9ydh0LlikaYUprLUC/CUwSZCSksRpHJHi2Nau9KvK2oVwJVOT/hmBGaExekKNdk9GMyX8G4BjM+JFeiiOdMQSHp1dEYzrcDO4bxjYDCbv4oakw5//P1n+F59hEYgo3fl4WPfBF24FigTYIeDEkGJoPxUJi1+oA+de/3znhkRIEqD0nM+zIyGAgW8hySjWH/rABD5cV6vO4jZgcQGm7mQwPG33ENhiylBy23VrVwSF0sCf70XGqieKAdTonlPg/aqLexXiMvyFWerMD7YBBfNvIxggNimvbVdx7kqAwQwzEzc5rpqipjfTPEPoZ1jhthOZlQ63ZY+LdJNnu1MADsb90NLJMM1Lb93Q3ObJgktN6xe3v/+B3Cg04mZlY9cxPGB6ANPxjWdP6JTxlwPTjXRIiIyELnd9ejBbL3di0TTY3EHqGNmoK3Dr3noTJba0Zdev6d59FR4h0194EF3bsxUMxexQDP5++YmZW+tUhUzfr/NjppYuusjqNOa06J8R+eVBp7bUB8dv7pbR07ugJBydIs7WmBlwIW9OndJxRYbrXighd6+Fm1b4TWf2M1Xjemcaf3KDoQ7GZCF6lpFmKcs94UOYpu3k0TpYIhJ8Bx682oo2AGa3dRrzar1crsK1qaJwxrqM1uGbyy6Vbepn2+qE++DCflKHfR7sxw9RcgCb7JDt3z6QH0RGZYyxosOThBEICwDrxl6aTdqNEWK+MBDgIiYwlhU+u8/09Ob34/2sovGK1s1h+yl3SbbnEb+S+5r7Rt3ldlvCOql2oAAAAA=',name:'Samsung Galaxy Z Fold7 5G',price:186999,discription:'Samsung Galaxy Z Fold4 5G (Graygreen, 12GB RAM, 256GB Storage) with No Cost EMI/Additional Exchange Offers'}))} xmlns="http://www.w3.org/2000/svg" width="16px" className="fill-pink-600 inline-block" viewBox="0 0 64 64">
                    <path
                      d="M45.5 4A18.53 18.53 0 0 0 32 9.86 18.5 18.5 0 0 0 0 22.5C0 40.92 29.71 59 31 59.71a2 2 0 0 0 2.06 0C34.29 59 64 40.92 64 22.5A18.52 18.52 0 0 0 45.5 4ZM32 55.64C26.83 52.34 4 36.92 4 22.5a14.5 14.5 0 0 1 26.36-8.33 2 2 0 0 0 3.27 0A14.5 14.5 0 0 1 60 22.5c0 14.41-22.83 29.83-28 33.14Z"
                      data-original="#000000"></path>
                  </svg>
                </div>
                <button type="button" onClick={()=>(addTocart( { id:4,img:'https://images.samsung.com/is/image/samsung/p6pim/in/s2602/gallery/in-galaxy-s26-ultra-s948-sm-s948bzvbins-550793678?imbypass=true',name:'Samsung Galaxy Z Fold7 5G',price:186999,discription:'Samsung Galaxy Z Fold4 5G (Graygreen, 12GB RAM, 256GB Storage) with No Cost EMI/Additional Exchange Offers'}))} className="text-sm px-2 py-2  font-medium cursor-pointer w-full bg-gray-900  text-white tracking-wide ml-auto outline-none border-none rounded-lg active:bg-white active:text-black ">Add to cart</button>
              </div>
            </div>

            <div className="bg-white shadow-sm border border-gray-200 rounded-lg p-3">
               <Link to ={`product/104`} href="javascript:void(0)" className="block">
                <div className="aspect-[12/11] bg-gray-100 rounded-lg p-4">
                  <img src="https://m.media-amazon.com/images/I/41AQ2FayWPL._SY300_SX300_QL70_FMwebp_.jpg" alt="Product 3"
                    className="w-full h-full object-contain" />
                </div>

                <div className="flex gap-2 mt-4">
                  <h5 className="text-base font-semibold text-slate-900">Vivo X300 5G</h5>
                  <h6 className="text-base text-slate-900 font-bold ml-auto">₹75,998–₹75,999</h6>
                </div>
                <p className="text-slate-600 text-[13px] mt-2">Laser AF, Autofocus (selfie camera), PDAF (periscope telephoto)</p>
              </Link>
              <div className="flex items-center gap-2 mt-6">
                <div
                  className="bg-pink-200 hover:bg-pink-300 w-12 h-9 flex items-center justify-center rounded-lg cursor-pointer" title="Wishlist">
                  <svg onClick={()=>(addToWishlist({id:5,img:'https://m.media-amazon.com/images/I/41AQ2FayWPL._SY300_SX300_QL70_FMwebp_.jpg',name:'Vivo X300 5G',price:75998,discription:'Laser AF, Autofocus (selfie camera), PDAF (periscope telephoto)'}))} xmlns="http://www.w3.org/2000/svg" width="16px" className="fill-pink-600 inline-block" viewBox="0 0 64 64">
                    <path
                      d="M45.5 4A18.53 18.53 0 0 0 32 9.86 18.5 18.5 0 0 0 0 22.5C0 40.92 29.71 59 31 59.71a2 2 0 0 0 2.06 0C34.29 59 64 40.92 64 22.5A18.52 18.52 0 0 0 45.5 4ZM32 55.64C26.83 52.34 4 36.92 4 22.5a14.5 14.5 0 0 1 26.36-8.33 2 2 0 0 0 3.27 0A14.5 14.5 0 0 1 60 22.5c0 14.41-22.83 29.83-28 33.14Z"
                      data-original="#000000"></path>
                  </svg>
                </div>
                <button type="button"onClick={()=>(addTocart({id:5,img:'https://m.media-amazon.com/images/I/41AQ2FayWPL._SY300_SX300_QL70_FMwebp_.jpg',name:'Vivo X300 5G',price:75998,discription:'Laser AF, Autofocus (selfie camera), PDAF (periscope telephoto)'}))} className="text-sm px-2 py-2 font-medium cursor-pointer w-full bg-gray-900  text-white tracking-wide ml-auto  rounded-lg active:bg-white active:text-black    ">Add to cart</button>
              </div>
            </div>

            <div className="bg-white shadow-sm border border-gray-200 rounded-lg p-3">
               <Link to ={'/product/105'} href="javascript:void(0)" className="block">
                <div className="aspect-[12/11] bg-gray-100 rounded-lg p-4">
                  <img src="https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Computers%20Peripherals/Laptop/Images/313266_0_z6cyc2.png?tr=w-360" alt="Product 3"
                    className="w-full h-full object-contain" />
                </div>

                <div className="flex gap-2 mt-4">
                  <h5 className="text-base font-semibold text-slate-900">ASUS Zenbook</h5>
                  <h6 className="text-base text-slate-900 font-bold ml-auto">₹104,990</h6>
                </div>
                <p className="text-slate-600 text-[13px] mt-2">1 Intel Core Ultra 5 225H Touchscreen Notebook Laptop (16GB, 1TB SSD, Windows 11 </p>
              </Link>
              <div className="flex items-center gap-2 mt-6">
                <div
                  className="bg-pink-200 hover:bg-pink-300 w-12 h-9 flex items-center justify-center rounded-lg cursor-pointer" title="Wishlist">
                  <svg onClick={()=>addToWishlist({id:6,img:'https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Computers%20Peripherals/Laptop/Images/313266_0_z6cyc2.png?tr=w-360',name:'ASUS Zenbook',price:104990,discription:'ASUS Zenbook 14, Smartchoice,AMD Ryzen AI 5 340, AI PC(AMD Radeon Graphics/16GB RAM/512GB SSD/3K OLED/14/120Hz/Windows 11/M365 Basic (1Year)*/Office Home 2024/Jade Black/1.2 Kg) UM3406KA-PP240WS'})} xmlns="http://www.w3.org/2000/svg" width="16px" className="fill-pink-600 inline-block" viewBox="0 0 64 64">
                    <path
                      d="M45.5 4A18.53 18.53 0 0 0 32 9.86 18.5 18.5 0 0 0 0 22.5C0 40.92 29.71 59 31 59.71a2 2 0 0 0 2.06 0C34.29 59 64 40.92 64 22.5A18.52 18.52 0 0 0 45.5 4ZM32 55.64C26.83 52.34 4 36.92 4 22.5a14.5 14.5 0 0 1 26.36-8.33 2 2 0 0 0 3.27 0A14.5 14.5 0 0 1 60 22.5c0 14.41-22.83 29.83-28 33.14Z"
                      data-original="#000000"></path>
                  </svg>
                </div>
                <button type="button" onClick={()=>addTocart({id:6,img:'https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Computers%20Peripherals/Laptop/Images/313266_0_z6cyc2.png?tr=w-360',name:'ASUS Zenbook',price:104990,discription:'ASUS Zenbook 14, Smartchoice,AMD Ryzen AI 5 340, AI PC(AMD Radeon Graphics/16GB RAM/512GB SSD/3K OLED/14/120Hz/Windows 11/M365 Basic (1Year)*/Office Home 2024/Jade Black/1.2 Kg) UM3406KA-PP240WS'})} className="text-sm px-2 py-2 font-medium cursor-pointer w-full bg-gray-900 text-white tracking-wide ml-auto outline-none border-none rounded-lg active:bg-white active:text-black ">Add to cart</button>
              </div>
            </div>

            <div className="bg-white shadow-sm border border-gray-200 rounded-lg p-3">
               <Link to ={'/product/106'} href="javascript:void(0)" className="block">
                <div className="aspect-[12/11] bg-gray-100 rounded-lg p-4">
                  <img src="https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSnbzncqWW-QKX88R2K8kEFHxXn8tlxEeSE_9_uOkxrYs0sySpee9SACtkIUNva4nmApKMyjEQ4jNkKxbaL1DPYbtYB9D45" alt="Product 3"
                    className="w-full h-full object-contain" />
                </div>

                <div className="flex gap-2 mt-4">
                  <h5 className="text-base font-semibold text-slate-900">Lenovo LOQ 13th Gen Gaming Laptop</h5>
                  <h6 className="text-base text-slate-900 font-bold ml-auto">₹98,990–₹1,09,998</h6>
                </div>
                <p className="text-slate-600 text-[13px] mt-2">Operating System
Windows OS
Processor 
</p>
              </Link>
              <div className="flex items-center gap-2 mt-6">
                <div
                  className="bg-pink-200 hover:bg-pink-300 w-12 h-9 flex items-center justify-center rounded-lg cursor-pointer" title="Wishlist">
                  <svg onClick={()=>addToWishlist({id:7,img:'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSnbzncqWW-QKX88R2K8kEFHxXn8tlxEeSE_9_uOkxrYs0sySpee9SACtkIUNva4nmApKMyjEQ4jNkKxbaL1DPYbtYB9D45',name:'Lenovo LOQ 13th Gen Gaming Laptop',price:109998,discription:'Lenovo LOQ, 13th Gen Intel Core i7 13700HX, RTX 5050-8GB, 16GB RAM, 1TB SSD, FHD, 15.6"/39.6cm, 144Hz, Windows 11, Office 2024, Grey, 2.4Kg, 440 AI Tops, 3 Mon. Game Pass, 83JE00U7IN, AI Gaming Laptop'})} xmlns="http://www.w3.org/2000/svg" width="16px" className="fill-pink-600 inline-block" viewBox="0 0 64 64">
                    <path
                      d="M45.5 4A18.53 18.53 0 0 0 32 9.86 18.5 18.5 0 0 0 0 22.5C0 40.92 29.71 59 31 59.71a2 2 0 0 0 2.06 0C34.29 59 64 40.92 64 22.5A18.52 18.52 0 0 0 45.5 4ZM32 55.64C26.83 52.34 4 36.92 4 22.5a14.5 14.5 0 0 1 26.36-8.33 2 2 0 0 0 3.27 0A14.5 14.5 0 0 1 60 22.5c0 14.41-22.83 29.83-28 33.14Z"
                      data-original="#000000"></path>
                  </svg>
                </div>
                <button type="button" onClick={()=>addTocart({id:7,img:'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSnbzncqWW-QKX88R2K8kEFHxXn8tlxEeSE_9_uOkxrYs0sySpee9SACtkIUNva4nmApKMyjEQ4jNkKxbaL1DPYbtYB9D45',name:'Lenovo LOQ 13th Gen Gaming Laptop',price:109998,discription:'Lenovo LOQ, 13th Gen Intel Core i7 13700HX, RTX 5050-8GB, 16GB RAM, 1TB SSD, FHD, 15.6"/39.6cm, 144Hz, Windows 11, Office 2024, Grey, 2.4Kg, 440 AI Tops, 3 Mon. Game Pass, 83JE00U7IN, AI Gaming Laptop'})} className="text-sm px-2 py-2 font-medium cursor-pointer w-full  bg-gray-900 active:bg-white active:text-black  text-white tracking-wide ml-auto outline-none border-none rounded-lg ">Add to cart</button>
              </div>
            </div>

            <div className="bg-white shadow-sm border border-gray-200 rounded-lg p-3">
               <Link to ={'/product/107'} href="javascript:void(0)" className="block">
                <div className="aspect-[12/11] bg-gray-100 rounded-lg p-4">
                  <img src="https://m.media-amazon.com/images/I/616ZzloUDIL._SX569_.jpg" alt="Product 3"
                    className="w-full h-full object-contain" />
                </div>

                <div className="flex gap-2 mt-4">
                  <h5 className="text-base font-semibold text-slate-900">Oneplus Nord 5 5g</h5>
                  <h6 className="text-base text-slate-900 font-bold ml-auto">₹33,999</h6>
                </div>
                <p className="text-slate-600 text-[13px] mt-2">Accelerometer, Compass, Gyro, In-display fingerprint sensor </p>
              </Link>
              <div className="flex items-center gap-2 mt-6">
                <div
                  className="bg-pink-200 hover:bg-pink-300 w-12 h-9 flex items-center justify-center rounded-lg cursor-pointer" title="Wishlist">
                  <svg onClick={()=>addToWishlist({id:8,img:'https://m.media-amazon.com/images/I/616ZzloUDIL._SX569_.jpg',name:'Oneplus Nord 5 5g',price:33999,discription:'OnePlus Nord 5 | Snapdragon 8s Gen 3 | Stable 144FPS Gaming | Dual 50MP Flagship Camera | Powered by OnePlus AI | 256GB 8GB | Phantom Grey'})}  xmlns="http://www.w3.org/2000/svg" width="16px" className="fill-pink-600 inline-block" viewBox="0 0 64 64">
                    <path
                      d="M45.5 4A18.53 18.53 0 0 0 32 9.86 18.5 18.5 0 0 0 0 22.5C0 40.92 29.71 59 31 59.71a2 2 0 0 0 2.06 0C34.29 59 64 40.92 64 22.5A18.52 18.52 0 0 0 45.5 4ZM32 55.64C26.83 52.34 4 36.92 4 22.5a14.5 14.5 0 0 1 26.36-8.33 2 2 0 0 0 3.27 0A14.5 14.5 0 0 1 60 22.5c0 14.41-22.83 29.83-28 33.14Z"
                      data-original="#000000"></path>
                  </svg>
                </div>
                <button type="button"onClick={()=>addTocart({id:8,img:'https://m.media-amazon.com/images/I/616ZzloUDIL._SX569_.jpg',name:'Oneplus Nord 5 5g',price:33999,discription:'OnePlus Nord 5 | Snapdragon 8s Gen 3 | Stable 144FPS Gaming | Dual 50MP Flagship Camera | Powered by OnePlus AI | 256GB 8GB | Phantom Grey'})}  className="text-sm px-2 py-2 font-medium cursor-pointer w-full bg-gray-900 text-white tracking-wide ml-auto outline-none border-none rounded-lg active:bg-white active:black ">Add to cart</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home