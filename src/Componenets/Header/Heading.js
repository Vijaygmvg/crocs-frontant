import React, { useState } from 'react'
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { CiUser } from "react-icons/ci";
import { CiHeart } from "react-icons/ci";
import { BsCart } from "react-icons/bs";
import HoverMenu from '../Content/HoverMenu';


export default function Heading() {
  const [hover,setHover]=useState(false)
  const hoverSet=()=>{
    setHover(true)
  }
  const removeHonor=()=>{
    setHover(false)
  }
  return (
    <div>
    <div className=" border border-solid border-black fixed top-[5vh] left-0 bottom-[15vh] right-1 flex flex-row text-black gap-[10px] flex-nowrap h-[10vh] bg-slate-50 border-y-2 ">
      <div className="flex justify-center items-center flex-[1.5] font-bold text-[100%] text-4xl m-auto">crocks</div>
      <div  className=" flex justify-center items-center flex-[1] font-bold m-auto" onMouseEnter={hoverSet}>women </div>
      <div className=" flex justify-center items-center  flex-[0.7] font-bold m-auto">men </div>
      <div className=" flex justify-center items-center flex-[0.7] font-bold m-auto">kid </div>
      <div className=" flex justify-center items-center flex-[1.2]  font-bold m-auto">jefror</div>
      <div className="flex justify-center items-center flex-[1.2] font-bold m-auto whitespace-nowrap overflow-hidden text-ellipsis">best seller </div>
      <div className="flex justify-center items-center flex-[1.4] font-bold m-auto whitespace-nowrap overflow-hidden text-ellipsis">new arrival</div>
      <div className="flex justify-center items-center flex-[1] font-bold m-auto">crocsocs </div>
      <div className="flex justify-center items-center flex-[1] font-bold text-green-500 m-auto">slaes</div>
      <div className="flex justify-center items-center flex-[1.5] font-bold m-auto text-blue-500 whitespace-nowrap overflow-hidden text-ellipsis">spotlight deal</div>
    
    <div className="flex  flex-[0.7] flex-row ml-[5%] justify-between mt-[10px] h-[70%]   items-center  border border-solid border-black rounded-md bg-white w-[160px]">
      <div  className='flex flex-row w-[70%]'>
        <input className='outline-none max-w-[100%]' placeholder='search'/>
      </div>
      <div className='flex flex-row items-center justify-end'>
        <MagnifyingGlassIcon size={20} className='h-5 ' />
      </div>
  
</div>

      <div className="flex justify-center items-center flex-[0.5] m-auto" >
        <CiUser size={25}/>
      </div>
      <div className="flex justify-center items-center flex-[0.5] m-auto">
        <CiHeart size={25}/>
      </div>
      <div className="flex justify-center items-center flex-[0.5] m-auto">
        <BsCart size={25} />
      </div>

    </div>
    {
      hover?
    <div onMouseLeave={removeHonor}>
     <HoverMenu/>
    </div>:null
}
    
    </div>
  )
}
