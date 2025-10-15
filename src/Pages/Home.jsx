import { useEffect } from "react";
import { getData } from "../Components/Context/DataContext";
import SideCard from "../Components/Fragments/SideCard";
import BannerHome from "../Components/Layouts/BannerHome";
import Card from "../Components/Fragments/Card";
import CardLayout from "../Components/Layouts/CardLayout";
import { FaHeart } from "react-icons/fa";
import { IoLogoDiscord } from "react-icons/io5";
import NewsLayout from "../Components/Layouts/NewsLayout";
import CardLoading from "../Components/Fragments/CardLoading";

const Home = () => {

  const { allAnime, data } = getData()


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

  // console.log(topMovie)

  const formatRibu = (angka) => {
    if (typeof angka !== 'number' || isNaN(angka)) return 0;
    return new Intl.NumberFormat('id-ID', { style: 'decimal' }).format(angka);
  };

  return (
    <div className="bg-[#222831] pt-10">
      <div className="px-[7%] flex flex-wrap justify-between">
        <div className="border border-red-500 w-[70%]">
          <BannerHome />

          <CardLayout title="Top Score Anime">
            {
              topAnime.length > 0 ? (
                topAnime.slice(0, 5).map((item, index) => {
                  return (

                    <Card
                      key={index}
                      image={item.images.jpg.image_url}
                      name={item.title}
                      type={item.type}
                      score={item.score}
                    />

                  )
                })

              ) : (
                <CardLoading />
              )
            }
          </CardLayout>

          <CardLayout title="Top Score Movie">
            {
              topMovie.length > 0 ? (
                topMovie.slice(0, 5).map((item, index) => {
                  return (
                    <Card
                      key={index}
                      image={item.images.jpg.image_url}
                      name={item.title}
                      type={item.type}
                      score={item.score}
                    />
                  )
                })

              ) : (
                <CardLoading />
              )
            }
          </CardLayout>

          <NewsLayout />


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
