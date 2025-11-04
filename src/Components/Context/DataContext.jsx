import axios from "axios";
import { createContext, useContext, useState } from "react";


const DataContext = createContext(null)


export const DataProvider = ({ children }) => {

  const [data, setData] = useState([])

  const allAnime = async () => {
    try {
      const res = await axios.get('https://api.jikan.moe/v4/anime')
      setData(res.data.data)
    } catch (error) {
      setData([]) // tetap array
      // setData('Data Tidak Ada', error)
    }
  }

  return (
    <DataContext.Provider value={{ data, setData, allAnime }}>
      {children}
    </DataContext.Provider>
  )
}

export const getData = () => useContext(DataContext)