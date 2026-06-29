import { NavLink } from "react-router-dom"

const Navbar = () => {
  return (
    <div className="fixed top-0 left-0 z-50 flex flex-row gap-10 md:gap-10 lg:gap-15 w-full p-4 items-center justify-center text-white bg-gray-600/70 bg-clip-padding backdrop-filter backdrop-blur-lg bg-opacity-20 border border-gray-100 text-base lg:text-lg">
        <NavLink to={"/"} className={({isActive}) => 
            `font-bold hover:text-gray-800 transition-color duration-300 ease-in-out
            ${isActive ? "underline underline-offset-8 decoration-3" : ""}
        `}>
            Home
        </NavLink>

        <NavLink to={"/Club"} className={({isActive}) => 
            `font-bold hover:text-gray-800 transition-color duration-300 ease-in-out
            ${isActive ? "underline underline-offset-8 decoration-3" : ""}
        `}>
            Clubs
        </NavLink>

        <NavLink to={"/About"} className={({isActive}) => 
            `font-bold hover:text-gray-800 transition-color duration-300 ease-in-out
            ${isActive ? "underline underline-offset-8 decoration-3" : ""}
        `}>
            About
        </NavLink>
    </div>
  )
}

export default Navbar