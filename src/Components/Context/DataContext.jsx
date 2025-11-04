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

  const allUser = async () => {
    const [user, setUser] = useState([])
    try {
      const res = await axios.get('https://api.jikan.moe/v4/users')
      setUser(res)
    } catch (error) {
      setUser([])
    }
  }

  return (
    <DataContext.Provider value={{ data, setData, allAnime, user, setUser,allUser  }}>
      {children}
    </DataContext.Provider>
  )
}

export const getData = () => useContext(DataContext)