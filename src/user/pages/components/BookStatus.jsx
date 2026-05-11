import React from 'react'

function BookStatus() {
  return (
    <div className='p-10 my-15 shadow rounded'>
        {/* duplicate uploaded books */}
        <div className="p-5 r0unded mt-4 bg-gray-100">
            <div className='md:grid grid-cols-[3fr_1fr'>
                <div className="px-4">
                    <h1 className='text-2xl'>title</h1>
                    <h2 className='text-xl'>author</h2>
                    <h3 className='text-ld text-blue-500'>$discount price</h3>
                    <p className='text-justify'>abstract</p>
                    {/* status images */}
                    <div className='flex mt-3'>
<img width={'120px'} height={'120px'} src="" alt="pending" />
<img width={'120px'} height={'120px'} src="" alt="approved" />
<img width={'120px'} height={'120px'} src="" alt="sold" />
                    </div>
                </div>
                <div className="px-4 mt-4 md:mt-0">
                    <img src="" className='w-full' alt="no image" />
                    <div className='mt-4 flex justify-end'>
                        <button className='bg-red-600 text-white p-2 rounded'>Delete</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default BookStatus