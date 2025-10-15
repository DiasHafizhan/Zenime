import React from 'react'

const SideCard = ({children, title}) => {
  return (
    <div>
      <h3 className="border-l-4 border-green-500 pl-4 text-xl font-semibold text-white mb-5">{title}</h3>
      <div className="inset-0 bg-gradient-to-b from-[#3b3b3b] via-transparent to-transparent text-gray-300 p-5 rounded-md">
        {children}
      </div>
    </div>
  )
}


const Desc = ({children}) => {
  return (
    <p>
      {children}
    </p>
  )
}

const Card = ({children, classname}) =>{
  return(
    <div className={`${classname}`}>
      {children}
    </div>
  )
}

SideCard.Desc = Desc
SideCard.Card = Card

export default SideCard
