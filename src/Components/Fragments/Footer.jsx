import React from 'react'
import { Bs9CircleFill } from 'react-icons/bs'

const Footer = () => {
  return (
    <div className='px-[7%] my-20 text-white'>
      <div className="w-full flex items-center justify-center">
        <h1 className='italic text-white text-4xl font-semibold flex items-baseline gap-2'>
          <Bs9CircleFill className='text-2xl' />
          Anime
        </h1>
      </div>
      <div className="flex justify-between items-center my-10 pb-7 border-b border-green-600">
        <p className='text-xl font-semibold'>Recommended</p>
        <div className="flex items-center gap-3">
          <a href="" className='w-fit py-2 px-2 rounded-3xl text-base border border-green-600 text-green-600 hover:bg-green-600 hover:text-white transition-all duration-300'>
            Instagram
          </a>
          <a href="" className='w-fit py-2 px-2 rounded-3xl text-base border border-green-600 text-green-600 hover:bg-green-600 hover:text-white transition-all duration-300'>
            Facebook
          </a>
          <a href="" className='w-fit py-2 px-2 rounded-3xl text-base border border-green-600 text-green-600 hover:bg-green-600 hover:text-white transition-all duration-300'>
            Linkedin
          </a>
        </div>
      </div>
      <div className="flex justify-between">
        <p className='text-white/70'>
          2025 | diashafizhan32@gmail.com
        </p>
        <p className='text-white/70'>
          Privacy Policy.Money-Back Policy.Team of us
        </p>
      </div>
    </div>
  )
}

export default Footer
