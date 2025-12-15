import React from 'react'

const ProjectCard = (props) => {
  return (
          <>
          <div className="h-full group hover:rounded-[50px] transition-all overflow-hidden lg:w-1/2 relative">
           <img className="h-full w-full object-cover" src={props.image1} alt="" />
           <div className="opacity-0 group-hover:opacity-100 transition-all ease-in-out 0.3s absolute top-0 left-0 h-full w-full bg-black/10 flex items-center justify-center">
            <h2 className=" upeercase text-white font-[font1] px-8 border-2 text-6xl rounded-4xl">view project</h2>
           </div>
          </div>
          <div className="h-full group hover:rounded-[50px] transition-all overflow-hidden lg:w-1/2 relative">
           <img className="h-full w-full object-cover" src={props.image2} alt="" />
           <div className="opacity-0 group-hover:opacity-100 transition-all ease-in-out 0.3s absolute top-0 left-0 h-full w-full bg-black/10 flex items-center justify-center">
            <h2 className=" upeercase text-white font-[font1] px-8 border-2 text-6xl rounded-4xl">view project</h2>
           </div>
          </div>
        </>
  )
}

export default ProjectCard