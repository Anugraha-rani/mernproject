import React from 'react'
import Header from '../user/pages/components/Header'
import Footer from '../components/Footer'
import { Link } from 'react-router-dom'
import { FaBackward } from 'react-icons/fa'

function PaymentFail() {
  return (
    <>
    <Header/>
    <div className='container min-h-screen flex justify-center items-center'>
        <div className='md:grid grid-cols-2 px-20 justify-center items-center my-10'>
            <div>
                <h1 className='text-blue-500 md:text-4xl font-bold'>Sorry!!! Payment is declined</h1>
                <p className='text-2xl my-10'>We apologize the inconvinience caused and appreciate your visit to Bookstore...</p>
<Link to={'/books'} className='flex items-center bg-blue-700 w-60 p-2 text-white font-bold'><FaBackward className='me-2'/>Explore More Books....</Link>
            </div>
<div className='flex justify-center items-center'>
    <img src="https://easyfashion.com.bd/wp-content/uploads/2021/04/payment-failed-min.gif" alt="" />
</div>
        </div>
    </div>
    <Footer/>
    </>
  )
}

export default PaymentFail