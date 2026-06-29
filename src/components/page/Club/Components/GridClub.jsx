import { useNavigate } from "react-router-dom"

const GridClub = ({products}) => {
    const navigate = useNavigate();
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-30 text-center">
        {products.map((club) => (
          <div key={club.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 ease-in-out">
              <img src={club.image} alt={club.name} className="w-full h-60 object-cover" loading="lazy"/>
              <div className="flex flex-col gap-6 p-6">
                  <h2 className="text-2xl font-bold">{club.name}</h2>
                  <p className="text-gray-600">{club.shortDescription}</p>
                  <button onClick={() => navigate(`/Club/${club.id}`)} className="self-center px-5 py-2 cursor-pointer rounded-lg bg-[#7657FF] text-white font-semibold hover:bg-[#9386FF] transition-color duration-300 ease-in-out">
                      View Details
                  </button>
              </div>
          </div>
        ))}
      </div>
    )
}

export default GridClub