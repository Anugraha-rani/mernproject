import React from 'react'
import Header from './components/Header'
import Footer from '../../components/Footer'
import { FaSearch } from 'react-icons/fa'
import { Link } from 'react-router-dom'




function Home() {
  return (
    <>
    <Header/>
   {/* hero section */}
   <div style={{height:"500px"}} className="flex flex-col justify-center items-center bg-[url(/landing.png)] bg-cover bg-center text-white">
   <div style={{height:"500px",backgroundColor:"rgba(0,0,0,0.6)"}} className='w-full flex flex-col items-center justify-center'>
    <h1 className='text-6xl font-bold'>Wonderful Gifts</h1>
    <p>Gift Your Family And Friends A Book</p>
    <div className='mt-9 flex items-center'>
      <input type="text" className='bg-white p-2 rounded-3xl w-100 text-black' placeholder='Search A Book ' />
<FaSearch className="text-gray-500 cursor-pointer" style={{marginLeft:"-40px"}}/>
    </div>
   </div>

   </div>
   {/* new arrivals */}
   <section className='md:px-40 my-5 p-5 flex flex-col justify-center items-center'>
    <h1 className='text-3xl font-bold'>NEW ARRIVALS</h1>
    <h1 className='text-4xl my-2'>Explore Our Latest Collection</h1>
    <div className='md:grid grid-cols-4 w-full my-10'>
{/* duplicate according to book */}
<div className='shadow rounded p-3 m-4 md:my-0'>
<img src="https://tse2.mm.bing.net/th/id/OIP.1Kis_mthP77favEcfzT93QHaLT?pid=Api&P=0&h=180" alt="book" />
<div className='flex flex-col justify-center items-center mt-4'>
  <h2 className='text-blue-700 font-bold text-xl'>Author</h2>
<h3 className='text-lg'>title</h3>
<p className='font-bold text-red-500'>price</p>
</div>
</div>
    </div>
<div className='text-center my-10'>
<Link to={'/books'} className='bg-black p-3 text-white font-black'>Explore More....</Link>
</div>
   </section>
   {/* authors */}
   <section className='md:grid grid-cols-2 items-center gap-10 p-5 md:px-40'>
<div className='text-center'>
<h2 className='text-xl font-bold'>FEATURED AUTHORS</h2>
<h3 className='text-xl'>Captivates with every word</h3>
<p className="p my-5 text-justify">
  Welcome to the author spotlight section of our bookstore website! This feature is designed to celebrate journeys, and help readers discover the minds behind their favorite books.
</p>
<p className='text-justify'>Our Author Features include:</p>
<p className='text-justify my-3'><span className='font-black'>Author Profiles:</span> Get to know each author through detailed profiles that highlight their biography, writing style, achievements, and personal inspirations.</p>
<p className='text-justify my-3'><span className='font-black'>Published works:</span> Explore a curated list of books written by the author with quick access to book details ,reviews and purchase options.</p>
<p className='text-justify my-3'><span className='font-black'>Interviews and Insights: </span>Exclusive interviews, behind the scenes stories and writing tips that offer a deeper look into the author's creative world.</p>
</div>
<div className='p-5 flex items-center justify-center'>
  <img className='' src="https://images.squarespace-cdn.com/content/v1/64bfd6aa127fba0754a78d65/1690617601186-7MS4W32UWBXKFKZTCQ14/authorphotos5-1024x683.jpg" alt="author" />
</div>
   </section>
   {/* testimonials */}
   <section className='md:px-40 my-5 p-5 flex flex-col justify-center items-center'>
   <h1 className='text-xl font-bold'>TESTIMONIALS</h1>
   <h1 className='text-xl my-2' >See What Others Are Saying</h1>
   <div className='my-5 flex flex-col justify-center items-center'>
    <img src="https://img.freepik.com/premium-photo/happy-man-ai-generated-portrait-user-profile_1119669-1.jpg" width={'200px'} style={{borderRadius:"50%"}} alt="" />
    <h3 className='my-3'>Luther King</h3>
    <p className='text-justify'>This bookstore has completely changed the way I discover new books. The recommendations are always spot-on, and the delivery is super fast. I love the clean interface and the huge collection! The user experience is amazing! Easy navigation, great deals, and beautifully organized categories. I appreciate how quickly customer support responds too.</p>
   </div>

   </section>

    <Footer/>
    </>
  )
}

export default Home