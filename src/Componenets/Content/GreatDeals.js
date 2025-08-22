import React from 'react'
import { Carousel } from 'react-responsive-carousel'
import 'react-responsive-carousel/lib/styles/carousel.min.css'; 

export default function GreatDeals() {
  return (
    <div>
        <Carousel autoPlay infiniteLoop showThumbs={false} showStatus={false} showIndicators={true} showArrows={true}>
         <div>
            <img src="images/GreatDeals/img1.png"/>
         </div>
         <div>
            <img src="images/GreatDeals/img1.png"/>
         </div>
        </Carousel>
    </div>
  )
}
