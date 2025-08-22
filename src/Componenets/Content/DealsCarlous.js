import React from 'react'
import { Carousel } from 'react-responsive-carousel'
import 'react-responsive-carousel/lib/styles/carousel.min.css'; 

export default function DealsCarlous() {
  return (
    <div className="h-[5vh] bg-slate-400">
       <Carousel autoPlay infiniteLoop showThumbs={false} showStatus={false} showIndicators={false} showArrows={true}>
        <div className=" flex  items-center justify-center">
          <div className="text-xl ">New Arrivals: <bold>Summer Styles</bold>
          Bright colors. Fresh designs.</div>
          </div>
        <div className="flex  items-center justify-center">
          <div className="text-xl ">Limited Edition Collab
          Grab them before they're gone!</div>
        </div>
        <div className=" flex  items-center justify-center">
          <div className="text-xl "> 50% Off Select Styles
          Today only — don’t miss out.</div>
        </div>
      </Carousel>
    </div>
  )
}
