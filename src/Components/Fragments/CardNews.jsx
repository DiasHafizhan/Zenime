import React from 'react'
import { FaCalendarAlt } from 'react-icons/fa'
import { SlCalender } from 'react-icons/sl'

const CardNews = ({ image, name, time }) => {
  return (
    <div className='flex mb-4 w-[48%] text-white hover:bg-[#37353E] cursor-pointer rounded-r-xl transition-all duration-200'>
      <div className="w-[50%]">
        <img
          src={image}
          alt="Deskripsi gambar yang relevan"
          className='rounded-l-xl w-full object-cover object-top h-[150px] transition-all duration-300 ease-in-out' 
/>

      </div>

      <div className="w-[50%] pl-4 pr-1 py-2">
        <h3 className='font-semibold text-base mb-3'>
          {name}
        </h3>

        <p className='flex items-center gap-2 text-sm'>
          <FaCalendarAlt className='text-green-600 font-bold' />
          {time}
        </p>
      </div>
    </div>
  )
}

export default CardNews
