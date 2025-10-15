import axios from 'axios'
import React, { useEffect, useState } from 'react'
import CardNews from '../Fragments/CardNews'
import { Link } from 'react-router-dom';


const formatDateOnly = (dateString) => {
  if (!dateString) return 'N/A';
  const dateObj = new Date(dateString);
  return dateObj.toLocaleDateString('id-ID', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

const NewsLayout = ({ children }) => {

  const [data, setData] = useState([])

  const dataNews = async () => {
    try {
      const res = await axios.get('https://api.jikan.moe/v4/anime/1/news')
      setData(res.data.data)
    } catch (error) {
      setData('Data Tidak ditemukan', error)
    }
  }


  useEffect(() => {
    dataNews()
  })


  return (
    <div className='w-full'>
      <h1 className='text-2xl text-white font-bold mb-4'>
        Anime & Manga News
      </h1>
      <div className="flex gap-7 flex-wrap w-full">
        {
          data.slice(0, 4).map((item, index) => {
            return (
              <CardNews
                key={index}
                image={item.images.jpg.image_url}
                name={item.title}
                time={formatDateOnly(item.date)}
              />
            )
          })

        }
      </div>
    </div>
  )
}

export default NewsLayout
