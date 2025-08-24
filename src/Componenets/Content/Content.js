import React from 'react'
import DealsCarlous from './DealsCarlous'
import LargeImage from './LargeImage'
import PopularCollections from './PopularCollections'
import GreatDeals from './GreatDeals'
import TrendingStyle from './TrendingStyle'
import ExploreNow from './ExploreNow'
import ShopByShihoruthe from './ShopByShihoruthe'
import BuyGetFree from './BuyGetFree'
import PersonalizeYourCrocks from './PersonalizeYourCrocks'
import ColorFulLok from './ColorFulLok'
import Services from './Services'
import FeedBack from './FeedBack'

export default function Content() {
  return (
    <div>
        <div className="pt-[15vh]">
        <DealsCarlous/>
        <LargeImage/>
        <PopularCollections/>
        <GreatDeals/>
        <TrendingStyle/>
        <ExploreNow/>
        <ShopByShihoruthe/>
        <BuyGetFree/>
        <PersonalizeYourCrocks/>
        <ColorFulLok/>
        <Services/>
        <FeedBack/>
        </div>
    </div>
  )
}
