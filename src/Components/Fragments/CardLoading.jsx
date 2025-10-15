import React from 'react'

const CardLoading = () => {
  return (    
      <div className="w-[150px] h-[200px] relative group overflow-hidden cursor-pointer rounded-xl bg-[#37353E]">
        <div className="absolute top-2 right-2 w-20 h-6 bg-[#4f4d56] rounded-lg"></div>
        <div className="absolute bottom-8 left-2 w-28 h-4 bg-[#4f4d56] rounded-lg"></div>
        <div className="absolute bottom-2 left-2 w-14 h-4 bg-[#4f4d56] rounded-lg"></div>
      </div>

  )
}

export default CardLoading
