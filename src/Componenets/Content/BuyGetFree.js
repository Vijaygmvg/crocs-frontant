import React from 'react'
import { Carousel } from 'react-responsive-carousel'
export default function BuyGetFree() {
  return (
   <div>
           <Carousel autoPlay infiniteLoop showThumbs={false} showStatus={false} showIndicators={true} showArrows={true}>
            <div>
               <img src="images/BuyGetFree/img1.png"/>
            </div>
            <div>
               <img src="images/BuyGetFree/img1.png"/>
            </div>
           </Carousel>
       </div>
  )
}
