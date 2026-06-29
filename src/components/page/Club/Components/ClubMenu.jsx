import { BsFillGridFill } from "react-icons/bs";
import { FaThList } from "react-icons/fa";

const ClubMenu = ({view, sortOrder, setView, setSortOrder}) => {
  return (
    <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16 lg:gap-24 xl:gap-30">
        <div className="flex flex-col gap-2 items-center">
          <h1 className="font-semibold text-base md:text-lg">Sorting</h1>
          <select 
            value={sortOrder} 
            onChange={(e) => setSortOrder(e.target.value)} 
            className="w-24 px-4 py-3 border-2 border-black rounded-lg font-bold cursor-pointer hover:bg-gray-100 transition-colors duration-300 ease-in-out"
        >
          <option value="asc">A - Z</option>
          <option value="desc">Z - A</option>
        </select>
        </div>

        <div className="flex flex-col gap-2 items-center">
          <h1 className="text-base md:text-lg font-semibold">Views</h1>
          <div className="flex flex-row gap-4">
              <button onClick={() => setView("grid")} 
                className={`flex flex-row items-center justify-center gap-3 px-4 py-3 
                border-2 border-black rounded-lg font-bold cursor-pointer
              hover:bg-gray-100 transition-colors duration-300 ease-in-out
                ${view === "grid" ? "bg-green-400 text-white hover:bg-green-500" : "bg-white"}
              `}>
                <BsFillGridFill size={22}/>
                Grid
              </button>
              
              <button onClick={() => setView("list")} 
                className={`flex flex-row items-center justify-center gap-3 px-4 py-3 
                border-2 border-black rounded-lg font-bold cursor-pointer
              hover:bg-gray-100 transition-colors duration-300 ease-in-out
                ${view === "list" ? "bg-green-400 text-white hover:bg-green-500" : "bg-white"}
              `}>
                <FaThList size={22}/>
                List
              </button>
          </div>

        </div>
    </div>
  )
}

export default ClubMenu