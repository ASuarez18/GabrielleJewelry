import React from 'react'

const ImageCarousel = ({ imgs }) => {
  return (
    <div className='bg-green-800 w-full h-[80%] sm:h-[83%] lg:h-[82%]'>
      <img src={imgs[0]} alt="" className='w-full h-full object-cover'/>
    </div>
  )
}

export default ImageCarousel