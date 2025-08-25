import React from "react";
import { GiWoodenClogs } from "react-icons/gi";
import { GiSlippers } from "react-icons/gi";
import { GiFlipFlops } from "react-icons/gi";
import { GiSonicShoes } from "react-icons/gi";
import { GiBallerinaShoes } from "react-icons/gi";
import { GiSocks } from "react-icons/gi";

const HoverMenu = () => {
  return (
    <div className="fixed top-[15vh] bottom-[15vh] left-0 w-[1100px] bg-white shadow-lg border border-gray-200 p-6 z-50">
      <div className="grid grid-cols-5 gap-8">

        
        <div className="col-span-1">
          <h3 className="font-bold mb-3">BY STYLE</h3>
          <ul className="space-y-3 text-sm text-gray-700">
            <li className="flex items-center space-x-2">
              <GiWoodenClogs size={15}/>
              <a href="#">Clogs</a>
            </li>
            <li className="flex items-center space-x-2">
              <GiSlippers size={15}/>
              <a href="#">Sandals</a>
            </li>
            <li className="flex items-center space-x-2">
              <GiFlipFlops size={15}/>
              <a href="#">Slides</a>
            </li>
            <li className="flex items-center space-x-2">
              <GiSonicShoes size={15} />
              <a href="#">Flip Flops</a>
            </li>
            <li className="flex items-center space-x-2">
              <GiBallerinaShoes size={15}/>
              <a href="#">Platforms & Wedges</a>
            </li>
            
            <li className="flex items-center space-x-2">
              <GiSocks size={15}/>
              <a href="#">Socks</a>
            </li>
            <li className="font-semibold">
              <a href="#" className="underline">Shop All</a>
            </li>
          </ul>
        </div>

        {/* Column 2 - By Collection */}
        <div className="col-span-1">
          <h3 className="font-bold mb-3">BY COLLECTION</h3>
          <ul className="space-y-3 text-sm text-gray-700">
            <li><a href="#">Platform</a></li>
            <li><a href="#">Brooklyn</a></li>
            <li><a href="#">Getaway</a></li>
            <li><a href="#">Classics</a></li>
            <li><a href="#">Crush</a></li>
            <li className="font-semibold">
              <a href="#" className="underline">Shop All Women's</a>
            </li>
            <li className="font-semibold">
              <a href="#" className="underline">Shop Sale</a>
            </li>
          </ul>
        </div>

        {/* Column 3, 4, 5 - Images */}
        <div className="col-span-3 grid grid-cols-3 gap-4">
          <div className="text-center">
            <img
              src="/images/hover/img1.png"
              alt="Women's Sandals"
              className="w-full object-cover h-32 rounded"
            />
            <a href="#" className="underline block mt-2 text-sm font-medium">
              Shop Women's Sandals
            </a>
          </div>

          <div className="text-center">
            <img
              src="/images/hover/img2.png"
              alt="Women's Clogs"
              className="w-full object-cover h-32 rounded"
            />
            <a href="#" className="underline block mt-2 text-sm font-medium">
              Shop Women's Clogs
            </a>
          </div>

          <div className="text-center">
            <img
              src="/images/hover/img3.png"
              alt="Jibbitz Charms"
              className="w-full object-cover h-32 rounded"
            />
            <a href="#" className="underline block mt-2 text-sm font-medium">
              Shop Jibbitz™ Charms
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HoverMenu;