import { useNavigate } from "react-router-dom"

const ListClub = ({ products }) => {
    const navigate = useNavigate();
    
  return (
    <div className="grid grid-cols-1 gap-10 text-center">
        {products.map((club) => (
            <div key={club.id} className="flex flex-col md:flex-row gap-4 md:gap-10 w-full px-6 py-7 md:px-10 md:py-7 lg:px-15 lg:py-10 bg-white shadow-lg hover:shadow-xl border-3 border-black rounded-xl">
                <img src={club.image} alt={club.name} className="w-38 h-28 md:w-74 md:h-54 rounded-lg" loading="lazy"/>
                <div className="flex flex-col gap-2 md:gap-5 w-full max-w-lg text-left justify-start">
                    <h2 className="text-xl md:text-2xl lg:text-3xl font-bold">{club.name}</h2>
                    <p className="text-base md:text-lg text-gray-600 warp-break-words">{club.shortDescription}</p>
                    <button onClick={() => navigate(`/Club/${club.id}`)} className="mt-auto self-end px-5 py-2 cursor-pointer rounded-lg bg-[#7657FF] text-white font-semibold hover:bg-[#9386FF] transition-color duration-300 ease-in-out">
                        View Details
                    </button>
                </div>
            </div>
        ))}
    </div>
  )
}

export default ListClub