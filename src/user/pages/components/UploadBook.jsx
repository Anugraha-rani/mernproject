import React from 'react'
import { FaPlus } from 'react-icons/fa'


function UploadBook() {
  return (
    <div className='p-10 my-20 mx-5 bg-gray-200'>
        <h1 className='text-center text-3xl font-medium'>Upload Book Details</h1>
        <div className='md:grid grid-col-2 mt-10 w-full'>
            <div className='px-3'>
                <div className='mb-3'>
                    <input type="text" placeholder='Book Title' className='w-full p-2 rounded bg-white ' />
                </div>
                <div className='mb-3'>
                    <input type="text" placeholder='Author' className='w-full p-2 rounded bg-white ' />
                </div>
                <div className='mb-3'>
                    <input type="text" placeholder='Book Cover Image URL' className='w-full p-2 rounded bg-white ' />
                </div>
                <div className='mb-3'>
                    <input type="text" placeholder='Total Pages' className='w-full p-2 rounded bg-white ' />
                </div>
                <div className='mb-3'>
                    <input type="text" placeholder='Original Price' className='w-full p-2 rounded bg-white ' />
                </div>
                <div className='mb-3'>
                    <input type="text" placeholder='Original Price' className='w-full p-2 rounded bg-white ' />
                </div>
                <div className='mb-3'>
                    <input type="text" placeholder='Discount Price' className='w-full p-2 rounded bg-white ' />
                </div>
                <div className='mb-3'>
                    <textarea type="text" placeholder='Abstract' rows={'5'} className='w-full p-2 rounded bg-white ' />
                </div>

            </div>
            <div className='px-3'>
<div className='mb-3'>
                    <input type="text" placeholder='Publisher' className='w-full p-2 rounded bg-white ' />
                </div>
                <div className='mb-3'>
                    <input type="text" placeholder='Language' className='w-full p-2 rounded bg-white ' />
                </div>
                <div className='mb-3'>
                    <input type="text" placeholder='ISBN' className='w-full p-2 rounded bg-white ' />
                </div>
                <div className='mb-3'>
                    <input type="text" placeholder='Category' className='w-full p-2 rounded bg-white ' />
                </div>
                {/* upload images */}
                <div className='mb-3 flex justify-center items-center mt-10'>
<label htmlFor="bookImages">
    <input type="file"  id='bookImages' hidden/>
    <img width={'200px'} height={'200px'} src="" alt="book file not found" />
</label>
                </div>
                {/* preview uploaded images */}
                <div className='flex justify-center items-center'>
                    <img src="" width={'70px'} height={'70px'} alt="book not found" />
                    <label htmlFor="bookUpload">
                        <input type="file" id='bookUpload' hidden/>
                        <FaPlus className='text-3xl ms-2'/>
                    </label>
                </div>
            </div>
        </div>
        {/* reset and add button */}
        <div className='flex justify-end w-full p-3 mt-8'>
    <button className='bg-gray-600 text-white rounded py-2 hover:text-gray-600 hover:bg-white px-3'>RESET</button>
    <button className='bg-blue-600 text-white rounded py-2 px-3 ms-5  hover:text-blue-600 hover:bg-white'>ADD BOOK DETAILS</button>

</div>
    </div>
  )
}

export default UploadBook