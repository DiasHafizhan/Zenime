import { useEffect, useState } from "react";
import { getData } from "../Components/Context/DataContext";
import SideCard from "../Components/Fragments/SideCard";
import BannerHome from "../Components/Layouts/BannerHome";
import Card from "../Components/Fragments/Card";
import CardLayout from "../Components/Layouts/CardLayout";
import { FaHeart } from "react-icons/fa";
import { IoLogoDiscord } from "react-icons/io5";
import NewsLayout from "../Components/Layouts/NewsLayout";
import CardLoading from "../Components/Fragments/CardLoading";
import axios from "axios";

const formatDateOnly = (dateString) => {
  if (!dateString) return 'N/A';
  const dateObj = new Date(dateString);
  return dateObj.toLocaleDateString('id-ID', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

const Home = () => {

  const { allAnime, data } = getData()
  const [users, setUsers] = useState([])

  const allUsers = async () => {
    try {
      const res = await axios.get('https://api.jikan.moe/v4/users')
      setUsers(res.data.data)
    } catch (error) {
      setUsers([])
    }
  }

  useEffect(() => {
    allUsers()
  }, [])

  console.log(users)

  useEffect(() => {
    allAnime()
  }, [])

  const topAnime = data.filter((item) => {
    return item.score > 8.0 && item.type === 'TV'
  })

  const topRank = data.filter((item) => {
    return item.favorites > 100000
  })

  const topMovie = data.filter((item) => {
    return item.type === 'Movie'
  })

  const formatRibu = (angka) => {
    if (typeof angka !== 'number' || isNaN(angka)) return 0;
    return new Intl.NumberFormat('id-ID', { style: 'decimal' }).format(angka);
  };

  return (
    <div className="pt-10">
      <div className="px-[7%] flex flex-wrap justify-between">
        <div className="w-[70%]">
          <BannerHome />

          <CardLayout title={'Top Score Anime'}>
            {topAnime.length > 0 ?
              topAnime.slice(0, 5).map((item, index) => {
                return (
                  <Card
                    key={index}
                    score={item.score}
                    name={item.title}
                    image={item.images.jpg.image_url}
                    type={item.type}
                  />
                )
              }) : (
                <CardLoading />
              )
            }
          </CardLayout>

          <CardLayout title={'Top Movie'}>
            {
              topMovie.length > 0 ?
                topMovie.map((item, index) => {
                  return (
                    <Card
                      key={index}
                      score={item.score}
                      image={item.images.jpg.image_url}
                      name={item.title}
                      type={item.type}
                    />
                  )
                }) :
                (
                  <CardLoading />
                )
            }
          </CardLayout>


          <NewsLayout />

          <div className="mt-10 p-5 text-white grid grid-cols-3 bg-[#273844] rounded-xl">
            <div className="col-span-2">
              <p className="text-base mb-2">News Latter</p>
              <h1 className="text-3xl/normal font-semibold">
                Get our weekly manga recommendtions
              </h1>
              <p className="text-sm text-white/70">
                No spam. No Scam. Just Manga
              </p>
              <div className="grid grid-cols-3 mt-4 gap-3">
                <div className="col-span-2">
                  <input
                    type="text"
                    className="border border-green-400 bg-transparent rounded-xl py-3 pr-10 pl-3 w-full focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="Search..."
                  />
                </div>
                <button className="w-full bg-green-600 hover:bg-green-500 transition-all duration-300 rounded-xl">
                  Subcribe
                </button>
              </div>
            </div>
            <div className="flex justify-end">
              <img
                src="https://m.media-amazon.com/images/M/MV5BYmYwZGE5OGItOGYzNC00OTM3LThhYjEtMmU4OGMwYmIxYjQxXkEyXkFqcGc@._V1_.jpg"
                alt=""
                className="h-[300px] rounded-t-xl"
              />
            </div>
          </div>
        </div>
        <div className="w-[25%] h-[250px]">
          <SideCard title="Announment">
            <SideCard.Desc>
              Welcome to our new website! Feel free to join and contribute. Make sure to join our Discord server as well.
            </SideCard.Desc>
          </SideCard>

          <button className="w-full py-3 border border-blue-500 bg-blue-800/10 text-blue-500 flex items-center text-lg justify-center my-10 rounded-xl gap-2">
            <IoLogoDiscord className="text-lg" />
            Join our Discord
          </button>

          <div className="my-14">
            <h3 className="border-l-4 border-green-500 pl-4 text-xl font-semibold text-white mb-5">
              Top Contributors
            </h3>
            {
              users.length > 0 ?
                users.slice(0, 3).map((item, index) => {
                  return (
                    <div className="flex items-center gap-4 mb-4" key={index}>
                      <img
                        src={item.images.jpg.image_url}
                        alt=""
                        className="w-12 h-12 rounded-full"
                      />
                      <div className="">
                        <p className="text-white mb-1">
                          {item.username}
                        </p>
                        <p className="text-white/70 text-sm">
                          {formatDateOnly(item.last_online)}
                        </p>
                      </div>
                    </div>
                  )
                }) : (
                  <CardLoading />
                )
            }
          </div>

          <SideCard title="Top Anime">
            <SideCard.Card classname="">
              {
                topRank.map((item, index) => {
                  return (
                    <div className="flex gap-4 mb-5 cursor-pointer w-full" key={index}>
                      <img
                        src={item.images.jpg.image_url}
                        alt=""
                        className="w-[95px] rounded-xl"
                      />
                      <div className="">
                        <p className="mb-3">
                          {item.title}
                        </p>
                        <div className="flex items-center text-red-500 font-medium gap-1 text-sm">
                          <FaHeart size={14} />
                          <span>{formatRibu(item.favorites)}</span>
                        </div>

                      </div>
                    </div>
                  )
                })
              }
            </SideCard.Card>
          </SideCard>


        </div>
      </div>
    </div>
  );
};

export default Home;
