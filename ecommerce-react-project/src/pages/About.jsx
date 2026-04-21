import React from 'react'

const About = () => {
  return (
    <div>

      <div className='p-10  ' >
        <h5 className='text-center text-3xl text-gray-800 font-bold '>Welcome to Emart!</h5>
        <div className='lg:mt-7 lg:ml-20 lg:mr-20 rounded-2xl sm:mr-6 sm:ml-6 lg:p-15 lg:space-y-5.5 bg-[url("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxhqLsrsKUfRguxIbj8DlyJyUtoUYELcT_Hw&s")] bg-cover sm:bg-center sm:h-200 md:h-180'>
          <div className=' lg:text-[19px] text-black-400 font-bold rounded-2xl lg:p-4 sm:text-[16px] sm:p-01 md:text[18px] md:p-2'><p>At Emart, we are committed to providing high-quality laptops and mobile phones at the best prices. Our platform offers a wide range of products, including gaming laptops, budget smartphones, and premium devices from top brands.</p>
            <button className='flex h-9 lg:text-[15px] sm:text-[13px] md:text-[14px] pt-1 w-32 sm:w-24 md:w-29 bg-gray-300 border border-gray-950 rounded-full align-middle justify-center mt-8  hover:bg-gray-950 hover:text-white hover: font-semibold'>Lern More

              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-4 h-3 mt-2 ml-1"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                />
              </svg>
            </button>
          </div>
          <div className=' lg:text-[19px] text-black-400 font-bold rounded-2xl lg:p-4 sm:text-[16px]  sm:p-1 md:text[18px]'><p>Our mission is to deliver 100% genuine products with excellent customer service, ensuring a smooth and reliable shopping experience for every customer.</p>
            <button className='flex h-9 lg:text-[15px] sm:text-[13px] md:text-[14px] sm:w-24 md:w-29 pt-1 w-32 bg-gray-300 border border-gray-950 rounded-full align-middle justify-center mt-8  hover:bg-gray-900 hover:text-white hover: font-semibold'>Lern More

              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-4 h-3 mt-2 ml-1"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                />
              </svg>
            </button>
          </div>
          <div className=' text-black-400 font-bold lg:text-[19px] rounded-2xl lg:p-4 sm:text-[16px] sm:p-1 md:text[18px] '> <p>We aim to become a trusted and leading name in the electronics ecommerce industry by focusing on quality, affordability, and customer satisfaction.</p>
            <button className='flex h-9 lg:text-[15px] sm:text-[13px] md:text-[14px] pt-1 w-32 sm:w-24 md:w-29 bg-gray-300  border border-gray-950 rounded-full align-middle justify-center mt-8  hover:bg-gray-950 hover:text-white hover: font-semibold'>Lern More

              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-4 h-3 mt-2 ml-1"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                />
              </svg>
            </button>

          </div>
        </div>

          <div className='lg:ml-20 lg:mr-20 mt-8 sm:mr-8 sm:ml-8 space-y-13 lg:p-15 sm:p-6 md:p-10    text-white  text-justify bg-[url("https://png.pngtree.com/thumb_back/fh260/background/20230717/pngtree-3d-concept-of-mobile-shopping-cart-for-online-shopping-image_3891857.jpg")]'>
            <h5 className='text-center text-5xl space-x-2'>Why choose Emart?</h5>
            <ul className='lg:ml-60 sm:ml-10 md:30  text-indigo-50 lg:pt-8 sm:4 md:6 text-2xl  font-bold'>
              <li>100% original and authentic products</li>
              <li>Fast and secure delivery</li>
              <li>Easy return and refund policy</li>
              <li>Friendly and responsive customer support</li>
            </ul>
          </div>

          <div className='ml-20 mr-20 mt-8 bg-black text-white text-center p-5  rounded-full text-xl'>At Emart, we believe in building long-term relationships with our customers by providing trust, value, and satisfaction.</div>
           <h6 className='ml-20 mr-20 bg-sky-300 text-[25px] font-bold mt-8 p-8 text-center rounded-full'>Thank you for choosing Emart!</h6>
      </div>
    </div>
  )
}

export default About