import { useNavigate } from "react-router-dom"

const NotFound = () => {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col items-center justify-center pt-30">
      <img src="/images/Not-Found.png" alt="NotFound" className="w-90"/>
      <div className="flex flex-col gap-4 items-center">
          <h1 className="font-extrabold text-3xl">Site Not Found</h1>
          <p className="font-semibold text-lg">
            Kinda Weird, The site you're looking for is not here
          </p>
          <button onClick={() => navigate("/")} className="border-2 border-black px-4 py-2 rounded-xl shadow-lg cursor-pointer hover:bg-gray-100/80 transition-colors duration-300 ease-in-out">
            Back to Website
          </button>
      </div>
    </div>
  )
}

export default NotFound