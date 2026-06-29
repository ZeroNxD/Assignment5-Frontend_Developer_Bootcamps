import { FaReact } from "react-icons/fa6";
import { RiTailwindCssFill } from "react-icons/ri";
import { IoLogoJavascript } from "react-icons/io5";
import { FaHtml5, FaGithub  } from "react-icons/fa";

const About = () => {
  return (
    <div className="flex items-center justify-center px-10 lg:px-20 pt-35">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-12 w-full max-w-5xl">
            <img src="/images/About Us.png" alt="About Us" className="flex-1 shrink-0"/>
            <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-4 md:gap-2">
                    <h1 className="font-extrabold text-xl lg:text-3xl text-center md:text-left">Campus Club Finder Application</h1>
                    <p className="text-sm lg:text-base text-center md:text-left warp-break-word">
                        Campus Club Finder is simple web application designed to help students
                        explore campus clubs. The application showcases five different clubs,
                        each featuring its own description, representative image, and a list of
                        upcoming events. Student can browse about avaiable clubs, view detailed
                        information, and join the clubs they are interested in. Once a club is 
                        joined, the membership status is saved locally so it remains available
                        even after refreshing the page.
                    </p>
                </div>

                <div className="flex flex-col gap-4">
                    <h1 className="text-xl lg:text-3xl text-center md:text-left font-bold">Techstack Used</h1>
                    <div className="flex flex-wrap gap-4 pb-5 md:pb-0 items-center justify-center md:items-start md:justify-start">
                        <div className="flex flex-row items-center justify-center gap-2 px-4 py-1 rounded-full border-2 border-black hover:bg-gray-100 transition-color duration-300 ease-in-out">
                            <FaReact w-5 h-5 md:w-8 md:h-8/>
                            <h1 className="font-semibold text-sm">React</h1>
                        </div>
                        <div className="flex flex-row items-center justify-center gap-2 px-4 py-1 rounded-full border-2 border-black hover:bg-gray-100 transition-color duration-300 ease-in-out">
                            <RiTailwindCssFill w-5 h-5 md:w-8 md:h-8/>
                            <h1 className="font-semibold text-sm">Tailwind</h1>
                        </div>
                        <div className="flex flex-row items-center justify-center gap-2 px-4 py-1 rounded-full border-2 border-black hover:bg-gray-100 transition-color duration-300 ease-in-out">
                            <IoLogoJavascript w-5 h-5 md:w-8 md:h-8/>
                            <h1 className="font-semibold text-sm">JavaScript</h1>
                        </div>
                        <div className="flex flex-row items-center justify-center gap-2 px-4 py-1 rounded-full border-2 border-black hover:bg-gray-100 transition-color duration-300 ease-in-out">
                            <FaHtml5 w-5 h-5 md:w-8 md:h-8/>
                            <h1 className="font-semibold text-sm">HTML</h1>
                        </div>
                        <div className="flex flex-row items-center justify-center gap-2 px-4 py-1 rounded-full border-2 border-black hover:bg-gray-100 transition-color duration-300 ease-in-out">
                            <FaGithub w-5 h-5 md:w-8 md:h-8/>
                            <h1 className="font-semibold text-sm">GitHub</h1>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default About