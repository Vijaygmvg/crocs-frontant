import React from 'react'
import { FaShippingFast } from "react-icons/fa";
import { SiEasyeda } from "react-icons/si";
import { MdVerified } from "react-icons/md";
export default function Services() {
  return (
    <div>
        <div className="flex flex-row justify-between gap-4">
            <div className="flex flex-col justify-center">
                  <div className="flex flex-row justify-center">  <FaShippingFast  size={50}/>
                </div>
                <div className='font-bold text-center'>free shipping</div>
                <div>Free shipping on all orders </div>
            </div>
              <div className="flex flex-col justify-center">
                  <div className="flex flex-row justify-center">  <SiEasyeda  size={50}/>
                </div>
                <div className='font- text-center'>free shipping</div>
                <div>Free shipping on all orders </div>
            </div>
              <div className="flex flex-col justify-center">
                  <div className="flex flex-row justify-center">  <MdVerified  size={50}/>
                </div>
                <div className='font-bold text-center'>crocs Guarantee</div>
                <div>Crocs products are 90 days Guarantee </div>
            </div>

        </div>
        </div>
   
  )
}
