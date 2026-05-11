import React, { useEffect, useState } from 'react'
import { FaBars, FaFacebookSquare, FaInstagram, FaPowerOff, FaTwitter, FaUser } from 'react-icons/fa'
import { FaGear } from 'react-icons/fa6'
import { Link } from 'react-router-dom'
import axiosInstance from '../../../api/axiosInstance'





function Header() {
    const [toggle,setToggle] =useState(false)
const [token,setToken]=useState("")
const [dp,setDp] = useState("")
const[userId,setUserId] = useState("")
const [dropDown,setDropDown] = useState(false)

useEffect(()=>{
  if(sessionStorage.getItem("token") && sessionStorage.getItem("user")){
    const userToken = sessionStorage.getItem("token")
    const user = JSON.parse(sessionStorage.getItem("user"))
    setToken(userToken)
    setDp(user?.picture)
    setUserId(user?._id)
  }
},[token])
    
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
            {   
            !token ?
            <Link to={'/login'} className='border border-black flex px-3 py-2 ms-3 items-center hover:bg-black hover:text-white'><FaUser className='me-1'/>Login</Link>
            :
            <div>
            {/* profile icon */}
            <button onClick={()=>setDropDown(!dropDown)} className='shadow-sm rounded ms-5 p-1 hover:bg-gray-100'>
            <img width={'40px'} height={'40px'} style={{borderRadius:"50%"}} src={dp==""?"https://static.vecteezy.com/system/resources/previews/018/765/757/original/user-profile-icon-in-flat-style-member-avatar-illustration-on-isolated-background-human-permission-sign-business-concept-vector.jpg":dp.startsWith("https://lh3.googleusercontent.com/")?dp:`${axiosInstance.defaults.baseURL}/uploads/${dp}`} alt="profile icon" />
            </button>
            {/* dropdown menu */}
            { dropDown &&
              <div className='absolute right-0 z-10 mt-2 w-40 bg-white shadow rounded ring-1 ring-black/5 p-2 focus:outline-hidden'>
              {/* profile link */}
              <Link to={'/profile/${userId}'} className='flex text-gray-600 items-center text-sm px-3 py-2'><FaGear className='me-1'/>Profile</Link>
              {/* logout btn */}
              <button className='flex items-center text-gray-600 text-sm px-3 py-2'><FaPowerOff classNameme-1/>Logout</button>
            </div>
            }
            
           </div>
} 
        </div>
       </div>
    
    {/* Nav part */}
    <nav className='bg-black w-full p-3 text-white md:flex justify-center items-center'>
        {/* menu and login at small screen */}
        <div className='flex justify-between items-center md:hidden text-2xl'>
    <button onClick={()=>setToggle(!toggle)}><FaBars/></button>
          {
            !token ?
            <Link to={'/login'} className='border border-black flex px-3 py-2 ms-3 items-center hover:bg-black hover:text-white'><FaUser className='me-1'/>Login</Link>
            :
            <div>
            {/* profile icon */}
            <button onClick={()=>setDropDown(!dropDown)} className='shadow-sm rounded ms-5 p-1 hover:bg-gray-100'>
            <img width={'40px'} height={'40px'} style={{borderRadius:"50%"}} src={dp==""?"https://static.vecteezy.com/system/resources/previews/018/765/757/original/user-profile-icon-in-flat-style-member-avatar-illustration-on-isolated-background-human-permission-sign-business-concept-vector.jpg":dp.startsWith("https://lh3.googleusercontent.com/")?dp:`${axiosInstance.defaults.baseURL}/uploads/${dp}`} alt="profile icon" />
            </button>
            {/* dropdown menu */}
            { dropDown &&
              <div className='absolute right-0 z-10 mt-2 w-40 bg-white shadow rounded ring-1 ring-black/5 p-2 focus:outline-hidden'>
              {/* profile link */}
              <Link to={'/profile/id'} className='flex text-gray-600 items-center text-sm px-3 py-2'><FaGear className='me-1'/>Profile</Link>
              {/* logout btn */}
              <button className='flex items-center text-gray-600 text-sm px-3 py-2'><FaPowerOff classNameme-1/>Logout</button>
            </div>
            }
            
           </div>
} 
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