import React from 'react'
import { Link } from 'react-router-dom'


function Pnf() {
  return (
    <div className='min-h-screen flex justify-center items-center flex-col'>
<img className='w-100' src="https://cdnl.iconscout.com/lottie/premium/thumb/404-error-page-3959253-3299952.gif" alt="pnf" />
<p>Oh No!</p>
<h3 className='text-2xl font-medium'>Look Like You're Lost</h3>
<p>The page you're looking for is not available</p>
<Link to={'/'} className='bg-black mt-5 px-3 py-2 text-white'>Home</Link>
    </div>
  )
}

export default Pnf