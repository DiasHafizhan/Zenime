import axios from 'axios'
import React, { useEffect, useState } from 'react'

const BannerHome = () => {

  const [banner, setBanner] = useState([])

  const anime = async () => {
    try {
      const res = await axios.get(`https://api.jikan.moe/v4/anime/${'mal_id', 1}`)
      setBanner(res.data.data)
    } catch (error) {
      setBanner('Data tidak ada', error)
    }
  }

  useEffect(() => {
    anime()
  }, [])

  // const backgroundStyle = {
  //   backgroundImage: `url(${banner.images.jpg.image_url})`,
  //   backgroundSize: 'cover',
  //   backgroundPosition: 'center',
  //   backgroundRepeat: 'no-repeat',
  // };


  return (

    <div className='relative w-full h-[400px] pt-20'>
      <div
        className='absolute inset-0'
        // style={backgroundStyle}
      ></div>


      <div
        className='absolute inset-0 bg-gradient-to-t from-[#222831] via-transparent to-transparent'
      ></div>


      <div className='absolute inset-0 flex items-end px-[7%] py-8 text-white z-10'>


        <div className='flex gap-5 items-end'>
          {/* <img
            src={banner.images.jpg.image_url}
            alt={banner.title}
            className='w-[150px] rounded-lg'
          /> */}

          <div className="flex-1">
            <div className="flex gap-3 mb-2">
              <button className='bg-green-600/50 border border-green-500 px-3 text-green-500 rounded-2xl py-[2px] text-sm'>
                {banner.type}
              </button>
              <button className='bg-green-600/50 border border-green-500 px-3 text-green-500 rounded-2xl py-[2px] text-sm'>
                {banner.rating}
              </button>
            </div>
            <h1 className='text-4xl font-bold mb-2'>
              {banner.title}
            </h1>
            <p className='line-clamp-2 text-gray-200'>
              {banner.synopsis}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BannerHome
