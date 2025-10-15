import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import Navbar from './Components/Fragments/Navbar'
import Footer from './Components/Fragments/Footer'


function App() {

  return (
    <BrowserRouter>
    <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
      </Routes>
    <Footer />
    </BrowserRouter>
  )
}

export default App
