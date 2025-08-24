import React from 'react'
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
export default function Heading() {
  return (
    <div className=" fixed top-[5vh] left-0 bottom-[15vh] right-1 flex flex-row text-black gap-[10px] flex-nowrap h-[10vh] bg-slate-300 border-y-2 border-black">
      <div className="flex justify-center items-center flex-[1.5] font-bold text-[100%] text-5xl m-auto">crocks</div>
      <div  className=" flex justify-center items-center flex-[1] m-auto">women </div>
      <div className=" flex justify-center items-center  flex-[0.7] m-auto">men </div>
      <div className=" flex justify-center items-center flex-[0.7] m-auto">kid </div>
      <div className=" flex justify-center items-center flex-[1.2] m-auto">jefror</div>
      <div className="flex justify-center items-center flex-[1.2] m-auto whitespace-nowrap overflow-hidden text-ellipsis">best seller </div>
      <div className="flex justify-center items-center flex-[1] m-auto whitespace-nowrap overflow-hidden text-ellipsis">new arrival</div>
      <div className="flex justify-center items-center flex-[1] m-auto">crocsocs </div>
      <div className="flex justify-center items-center flex-[1] m-auto">slaes</div>
      <div className="flex justify-center items-center flex-[1.5] m-auto whitespace-nowrap overflow-hidden text-ellipsis">spotlight deal</div>
    
    <div className="flex-none mt-[10px] h-[70%]  py-1 flex items-center justify-between border border-gray-400 rounded-md bg-white w-[160px]">
  <input
    type="text"
    placeholder="Search"
    className=" bg-transparent text-sm text-gray-700 placeholder-gray-500 outline-none"
  />
  <MagnifyingGlassIcon className="w-10 h-5 text-gray-800" />
</div>

      <div className="flex justify-center items-center flex-[1] m-auto" >me</div>
      <div className="flex justify-center items-center flex-[1] m-auto">heart</div>
      <div className="flex justify-center items-center flex-[1] m-auto">cart</div>

    </div>
  )
}
