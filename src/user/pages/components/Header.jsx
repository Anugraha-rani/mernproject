import React, { useState } from 'react'
import { FaBars, FaFacebookSquare, FaInstagram, FaTwitter, FaUser } from 'react-icons/fa'
import { Link } from 'react-router-dom'


function Header() {
    const [toggle,setToggle] =useState(false)

    
  return (
    <>
    {/* header top part */}
    <div className="grid grid-cols-3 p-3">
        {/* lodo */}
        <div className="flex items-center ">
            
<img width={'50px'} height={'50px'} src="https://tse1.mm.bing.net/th/id/OIP.1itGKGL1dL0YLSoGKJkoDwHaH-?pid=Api&P=0&h=180" alt="" />
<h1 className="text-2xl font-bold ms-2 md:hidden">BOOKSTORE</h1>
  </div>
       
        {/* title */}
        <div className='md:flex justify-center items-center hidden'>
<h1 className='text-3xl font-bold'>BOOKSTORE</h1>

        </div>
        <div className='md:flex items-center hidden justify-end'>
            <FaInstagram/>
            <FaTwitter/>
            <FaFacebookSquare/>
            {/* login link */}
            <Link to={'/login'} className='border border-black flex px-3 py-2 ms-3 items-center hover:bg-black hover:text-white'><FaUser className='me-1'/>Login</Link>
        </div>
       </div>
    
    {/* Nav part */}
    <nav className='bg-black w-full p-3 text-white md:flex justify-center items-center'>
        {/* menu and login at small screen */}
        <div className='flex justify-between items-center md:hidden text-2xl'>
    <button onClick={()=>setToggle(!toggle)}><FaBars/></button>
          <Link to={'/login'} className='border border-black flex px-3 py-2 ms-3 items-center hover:bg-black hover:text-white'><FaUser className='me-1'/>Login</Link>
        </div>
        <ul className={toggle?'flex flex-col':'md:flex hidden'}>
            <li><Link to={'/'} className='md:mx-4 mt-2 md:mt-0'>Home</Link></li>
            <li><Link to={'/books'} className='md:mx-4 mt-2 md:mt-0'>Books</Link></li>
            <li><Link to={'/contact'} className='md:mx-4 mt-2 md:mt-0'>Contact</Link></li>

        </ul>

    </nav>
    </>
  )
}

export default Header