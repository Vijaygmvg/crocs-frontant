import React from 'react'

export default function TrendingStyle() {
  return (
    <div>
        <div className="my-[20px] mx-[20px]"> 
        <div className="flex flex-row justify-start font-bold text-3xl my-3">Trending Style  </div>
        <div className="flex flex-row flex-row-6 flex-nowrap overflow-x-auto scrollbar-hide gap-4 ">
        <div className="min-w-[180px]  bg-slate-300 lg:w-[12.5%] "> <img src="/images/trendingstyle/img1.png"/></div>
        <div className="min-w-[180px] bg-slate-300  lg:w-[12.5%] "> <img src="/images/trendingstyle/img2.png"/></div>
         <div className="min-w-[180px] bg-slate-300  lg:w-[12.5%] "> <img src="/images/trendingstyle/img3.png"/></div>
        <div className="min-w-[180px] bg-slate-300  lg:w-[12.5%] "> <img src="/images/trendingstyle/img4.png"/></div>
        <div className="min-w-[180px] bg-slate-300  lg:w-[12.5%] "><img src="/images/trendingstyle/img5.png"/></div>
        
    </div>
    </div>
    </div>
  )
}
