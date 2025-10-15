import React, { useEffect } from 'react'
import { getData } from '../Context/DataContext'
import { FaStar } from 'react-icons/fa'

const Card = ({image, name, type, score }) => {
  return (
    <div className="w-[150px] relative group overflow-hidden cursor-pointer rounded-xl">

      <img
        src={image}
        alt={name || "Poster"}
        className="w-full h-auto group-hover:scale-110 transition-transform duration-500 ease-in-out"
      />

      <div
        className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
      ></div>

      <div
        className="absolute bottom-0 left-0 right-0 p-3 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"
      >
        <h1 className="text-sm font-semibold truncate">
          {name}
        </h1>
        <p className="text-xs text-gray-300">{type || '-'}</p>
      </div>
      <div className="absolute top-0 right-0 p-3 rounded-bl-lg">
        <span className="font-semibold text-sm text-white flex gap-2 items-center">
          <FaStar className='text-yellow-400' />
          {score || 'N/A'}
        </span>
      </div>
    </div>
  )
}

export default Card
