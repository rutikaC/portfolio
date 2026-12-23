import { LuDownload } from "react-icons/lu";
import { Link } from "react-router";

const HeroSection = () => {
  return (
    <div className="flex w-full  itmes-center justify-center mt-4">
    <div className="flex-col w-5xl  m-4">

        <div className=" flex items-center justify-center flex-col ">
            <h1 className="text-4xl md:text-6xl font-bold p-2 text-gray-300">
                Hi, I'm Rutika
            </h1>
            <h2 className=" bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent
            text-xl font-bold md:text-3xl md:font-semibold p-2">
                Full stack Developer
            </h2>
            <p className="text-sm md:text-lg text-center md:w-3xl font-light p-2">
                Turning ideas into functional, scalable, and user-friendly web applications 
                through clean code, creative thinking, and a passion for problem-solving.
            </p>
        </div>

        <div className="flex w-fll justify-center ">
            <Link to="">
            <button className="flex  items-center gap-2 font-semibold border border-purple-950 rounded-full p-2 m-2 
            bg-linear-to-r from-purple-400 to-pink-400 transition-all duration-300
            hover:shadow-pink-500/50">
                <p>Download Resume</p>
                <p><LuDownload /></p>
            </button>
            </Link>

        </div>

      </div>
    </div>
  )
}

export default HeroSection
