import { Link } from "react-router"

const Footer = () => {
  return (
    <div className="flex flex-col  m-4 ">
      
      <div className="flex w-full items-center justify-between ">


      <div className="flex w-1/2 ">
        <h1 className="flex font-extrabold text-purple-400 p-2">
             Rutika&lt;/&gt;
        </h1>
        </div>

         <div className="flex w-1/2 justify-end ">
            <ul className="hidden md:flex gap-4 p-2 text-gray-300 font-light text-md">
                <Link to="home">Home</Link>
                <Link to="about">About</Link>
                <Link to="skills">Skills</Link>
                <Link to="projects">Projects</Link>
                <Link to="contact">Contact</Link>
            </ul>
         </div>
      
        </div>
        <div className="border border-purple-950 shadow-2xl"></div>
      <div className="text-center">
        <p className="text-sm text-slate-400 font-light">
        &copy; All rights reserved.
        </p>
      </div>
    </div>
  )
}

export default Footer
