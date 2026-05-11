import React from 'react'
import { FaPowerOff } from 'react-icons/fa'

function AdminHeader() {
  return (
    <>
    {/* header top */}
    <div className='flex justify-between items-center p-3 md:px-20'>
      {/* logo */}
       <div className="flex items-center ">
            
<img width={'50px'} height={'50px'} src="https://tse1.mm.bing.net/th/id/OIP.1itGKGL1dL0YLSoGKJkoDwHaH-?pid=Api&P=0&h=180" alt="" />
<h1 className="text-2xl font-bold ms-2 md:hidden">BOOKSTORE</h1>
  </div>
  {/* logout */}
  <button className='flex items-center px-3 py-2 bg-black text-white rounded border-black hover:bg-white hover:text-black'>Logout<FaPowerOff className='ms-2'/></button>
    </div>
    {/* header marque*/}
    <div className='w-full p-3 bg-black text-white'>
      <marquee >Welcome Admin, Your all set to manage and monitor the system. Let,s get into work!!!</marquee>
    </div>
    </>
  )
}

export default AdminHeader