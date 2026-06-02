import React from 'react'
import TechCards from './TechCards'
import HomeOne from './HomeOne'
function HomePage({setActivetab}) {
  return (
    <>
    <HomeOne setActivetab={setActivetab}/>
    <TechCards/>
    </>
  )
}

export default HomePage