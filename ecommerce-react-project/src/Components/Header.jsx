import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Header = ({ cartCount, wishCount }) => {

  const [open, setOpen] = useState(false)


  return (
    <div>


      <header className="shadow-md bg-white tracking-wide relative z-50">

        <section


          className="flex items-center flex-wrap lg:justify-center gap-4 py-2.5 sm:px-10 px-4 border-gray-200 border-b min-h-[70px]">
          <div id="toggleOpen" className="flex ml-auto lg:hidden"
            onClick={() => setOpen(true)}>
            <button className="cursor-pointer">
              <svg className="w-7 h-7" fill="#000" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path fill-rule="evenodd"
                  d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                  clip-rule="evenodd"></path>
              </svg>
            </button>
          </div>

          {open && (
            <div
              className="fixed inset-0 bg-black/30"
              onClick={() => setOpen(false)}
            ></div>
          )}

          <div className={`fixed top-25 right-0 h-1/2 w-40 bg-white  
      ${open ? "translate-x-0" : "translate-x-full"} 
      transition duration-300`}>


            <div className='absolute top-0 right-5 bg-white flex flex-col space-y-4  '>
              <Link to={'/'}>Home</Link>
              <Link to={'/about'}>About</Link>
              <Link to={'/product'}>Product</Link>
              <Link to={'/contact'}>Contact</Link>

            </div>

          </div>


          <div className="left-10 absolute z-50 bg-gray-100 border border-gray-300 flex items-center px-4 py-2.5 rounded max-lg:hidden focus-within:bg-transparent">

            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 192.904 192.904"
              className="cursor-pointer fill-gray-400 mr-2.5 inline-block w-[18px] h-[18px]">
              <path
                d="m190.707 180.101-47.078-47.077c11.702-14.072 18.752-32.142 18.752-51.831C162.381 36.423 125.959 0 81.191 0 36.422 0 0 36.423 0 81.193c0 44.767 36.422 81.187 81.191 81.187 19.688 0 37.759-7.049 51.831-18.751l47.079 47.078a7.474 7.474 0 0 0 5.303 2.197 7.498 7.498 0 0 0 5.303-12.803zM15 81.193C15 44.694 44.693 15 81.191 15c36.497 0 66.189 29.694 66.189 66.193 0 36.496-29.692 66.187-66.189 66.187C44.693 147.38 15 117.689 15 81.193z">
              </path>
            </svg>

            <input type='text' placeholder='Search...' className="outline-none bg-transparent w-full text-sm" />
          </div>
          <div className='flex'>
            <div href="javascript:void(0)" className="max-sm:hidden"><img src="https://media.istockphoto.com/id/1193302484/vector/blue-circle-e-letter-logo-template-illustration-design-vector-eps-10.jpg?s=612x612&w=0&k=20&c=vRdYzZmQUQ1Xz92E4WUMewrTJ4yjfgA1WOCLaSmySsU=" alt="logo" className="w-12 " />

            </div>
            <span className='text-xl font-bold mb-2 text-blue-950 hidden sm:block  relative top-2 right-2.5'>Mart</span>
          </div>
          <a href="javascript:void(0)" className="  hidden max-sm:block"><img src="https://media.istockphoto.com/id/1193302484/vector/blue-circle-e-letter-logo-template-illustration-design-vector-eps-10.jpg?s=612x612&w=0&k=20&c=vRdYzZmQUQ1Xz92E4WUMewrTJ4yjfgA1WOCLaSmySsU=" alt="logo" className="w-9" />
          </a>

          <div className="lg:absolute lg:right-10 flex items-center ml-auto space-x-8">
            <Link to={'/Wishlist'} className="relative">

              <svg xmlns="http://www.w3.org/2000/svg" width="20px"
                className="cursor-pointer fill-gray-800 hover:-+ inline-block" viewBox="0 0 64 64">
                <path
                  d="M45.5 4A18.53 18.53 0 0 0 32 9.86 18.5 18.5 0 0 0 0 22.5C0 40.92 29.71 59 31 59.71a2 2 0 0 0 2.06 0C34.29 59 64 40.92 64 22.5A18.52 18.52 0 0 0 45.5 4ZM32 55.64C26.83 52.34 4 36.92 4 22.5a14.5 14.5 0 0 1 26.36-8.33 2 2 0 0 0 3.27 0A14.5 14.5 0 0 1 60 22.5c0 14.41-22.83 29.83-28 33.14Z"
                  data-original="#000000" />
              </svg>
              <span className="absolute left-auto -ml-1 top-0 rounded-full bg-gray-900 px-1 py-0 text-xs min-w-[15px] text-center text-white">{wishCount}</span>
            </Link>
            <Link to={'/Cart'}
              className="relative">
              <svg xmlns="http://www.w3.org/2000/svg" width="20px" height="20px"
                className="cursor-pointer fill-gray-800 hover:fill-blue-700 inline-block" viewBox="0 0 512 512">
                <path
                  d="M164.96 300.004h.024c.02 0 .04-.004.059-.004H437a15.003 15.003 0 0 0 14.422-10.879l60-210a15.003 15.003 0 0 0-2.445-13.152A15.006 15.006 0 0 0 497 60H130.367l-10.722-48.254A15.003 15.003 0 0 0 105 0H15C6.715 0 0 6.715 0 15s6.715 15 15 15h77.969c1.898 8.55 51.312 230.918 54.156 243.71C131.184 280.64 120 296.536 120 315c0 24.812 20.188 45 45 45h272c8.285 0 15-6.715 15-15s-6.715-15-15-15H165c-8.27 0-15-6.73-15-15 0-8.258 6.707-14.977 14.96-14.996zM477.114 90l-51.43 180H177.032l-40-180zM150 405c0 24.813 20.188 45 45 45s45-20.188 45-45-20.188-45-45-45-45 20.188-45 45zm45-15c8.27 0 15 6.73 15 15s-6.73 15-15 15-15-6.73-15-15 6.73-15 15-15zm167 15c0 24.813 20.188 45 45 45s45-20.188 45-45-20.188-45-45-45-45 20.188-45 45zm45-15c8.27 0 15 6.73 15 15s-6.73 15-15 15-15-6.73-15-15 6.73-15 15-15zm0 0"
                  data-original="#000000"></path>
              </svg>
              <span className="absolute left-auto -ml-1 top-0 rounded-full bg-gray-900 px-1 py-0 text-xs min-w-[15px] text-center text-white">{cartCount}</span>

            </Link>

            <Link to={'/SignIn'}

              className="px-4 py-2 text-sm rounded-full text-white border-2 border-gray-200 bg-gray-900 hover:bg-white hover:text-black">Sign In </Link>


          </div>
        </section>

        <div className="flex flex-wrap justify-center sm:px-10 px-4 py-3 relative">

          <div id="collapseMenu"
            className="max-lg:hidden lg:!block max-lg:before:fixed max-lg:before:bg-black max-lg:before:opacity-40 max-lg:before:inset-0 max-lg:before:z-50">

            <ul
              className="lg:flex lg:gap-x-10 max-lg:space-y-3 max-lg:fixed max-lg:bg- max-lg:w-2/3 max-lg:min-w-[280px] max-lg:top-0 max-lg:left-0 max-lg:p-4 max-lg:h-full max-lg:shadow-md max-lg:overflow-auto z-50">
              <li className="max-lg:border-b max-lg:border-gray-300 max-lg:pb-4 px-3 lg:hidden">
                <a href="javascript:void(0)"><img src="https://readymadeui.com/readymadeui.svg" alt="logo" className="w-36" />
                </a>
              </li>
              <Link to={'/'}
                className="hover:text-slate-900 text-blue-700 block font-medium text-[15px]">Home</Link>


              <Link to={'/About'}
                className="hover:text-blue-700 text-slate-900 font-medium text-[15px] block">About</Link>
              < Link to={'/Product'}
                className="hover:text-blue-700 text-slate-900 font-medium text-[15px] block">Product</Link>
              < Link to={'/Contact'}
                className="hover:text-blue-700 text-slate-900 font-medium text-[15px] block">Contact</Link>


            </ul>
          </div>


        </div>
      </header>
    </div>
  )
}


export default Header