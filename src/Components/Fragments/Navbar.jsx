import { Bs9CircleFill } from 'react-icons/bs'
import { CiBellOn, CiClock2, CiSearch } from 'react-icons/ci'
import { FiGithub } from 'react-icons/fi'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='bg-[#222831] px-[7%] py-[20px] flex gap-16 justify-between'>
      <h1 className='italic text-white text-4xl font-semibold flex items-baseline gap-2'>
        <Bs9CircleFill className='text-2xl' />
        Anime
      </h1>
      <ul className='flex items-center justify-between w-full text-white'>
        <li>
          <Link to={""} className='text-lg'>Anime</Link>
        </li>
        <li>
          <Link to={""} className='text-lg'>Manga</Link>
        </li>
        <li>
          <Link to={""} className='text-lg'>Novel</Link>
        </li>
        <li className="list-none">
          <div className="relative flex items-center">
            <input
              type="text"
              className="border border-pink-400 bg-transparent rounded-3xl py-3 pr-10 pl-3 w-full focus:outline-none focus:ring-2 focus:ring-pink-500"
              placeholder="Search..."
            />
            <div className="absolute right-3 cursor-pointer text-pink-500">
              <CiSearch size={22} />
            </div>
          </div>
        </li>
        <li>
          <Link to={''}>
            <CiBellOn className='text-2xl' />
          </Link>
        </li>
        <li>
          <Link to={''}>
            <CiClock2 className='text-2xl' />
          </Link>
        </li>
        <li>
          <Link to={''}>
            <FiGithub className='text-xl' />
          </Link>
        </li>
      </ul>
    </div>
  )
}

export default Navbar
