import { useNavigate } from "react-router-dom"

const Home = () => {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col gap-6 w-full h-screen bg-[url('/images/BINUS.jpg')] bg-cover bg-position-[65%_center] md:bg-center flex justify-center items-center px-4 sm:px-6 md:px-10 lg:px-16 xl:px-24">
        <div className="flex flex-col-reverse lg:flex-row justify-between items-center gap-15 p-8 bg-[#059eb3]/80 rounded-md bg-clip-padding backdrop-filter backdrop-blur-xs border border-gray-100">
            <div className="flex flex-col gap-10 text-left justify-center">
                <h1 className="text-center md:text-left text-white font-extrabold text-4xl">Welcome To Campus Club Finder Application</h1>
                <p className="text-white/90 text-center md:text-left max-w-xl font-semibold text-lg">
                  Discover and join campus clubs that match your interests. Explore events, connect with communities, 
                  and never miss an activity again.
                </p>
                <button onClick={() => navigate("/Club")} className="self-center md:self-start px-6 py-2 rounded-lg border-2 border-gray-800 bg-green-500 font-bold text-white cursor-pointer hover:bg-green-700 hover:border-gray-300 transition-color duration-300 ease-in-out">
                  Explore Our Clubs!
                </button>
            </div>

            <div className="hidden lg:flex">
                <img src="/images/Search.png" alt="" loading="lazy"/>
            </div>
        </div>
    </div>
  )
}

export default Home