import React from 'react'
import PersonalDetail from './PersonalDetail'
import AddressDetail from './AddressDetail'
import FavSub from './FavSub'

const MyInfo = () => {
  return (
    <>
        <div>
            <PersonalDetail name="Sitthichok kiddee" nickName="Earth" age="19" born="2006" hobby="Play game" hate="Silapakron"/>
            <AddressDetail no="80/1" gungwad="Nakonpathom" oumper="Mung" tumbon="Pongmadur" mail="73000"/>
            <FavSub no1="Black END" no2="Game Deverlop" no3="English"/>
        </div>
    </>
  )
}

export default MyInfo
