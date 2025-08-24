import React from 'react'
import { FaLocationDot } from "react-icons/fa6";
import { FaXTwitter } from "react-icons/fa6";
import { CiFacebook } from "react-icons/ci";
import { FaInstagram } from "react-icons/fa";

export default function FeedBack() {
  return (
    <div className="flex flex-col   justify-start gap-1">
        <div className=" flex flex-col justify-between     bg-black">
            <div className="flex flex-col items-center justify-between m-auto ">
            <div className="bg-blac  text-white  text-center max-w-[30vw] m-auto"> we 'd love you!</div>
            <div className='bg-black border rounded border-white  text-white text-center font-bold max-w-[30vw] m-[10px] hover:bg-white hover:text-black  '> leave  feedback</div>
            </div>
        </div>
        <div className=" flex flex-row justify-between h-[7vh] items-center bg-black text-white ">
                <div className="flex flex-row justify-start" ><FaLocationDot size={20}/>store locator </div>
                 <div className=' flex flex-row justify-start'>india </div>
                  <div className='flex flex-row justify-center'>
                    <div>Stay Connected </div>
                    <div><CiFacebook size={20}/></div>
                    <div><FaInstagram size={20}/></div>
                    <div><FaXTwitter size={20}/></div>
                  </div>

            
        </div>
    
    </div>
  )
}
