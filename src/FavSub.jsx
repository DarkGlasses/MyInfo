import React from 'react'

const FavSub = (props) => {
  return (
    <>
        <div className='bg-black text-white p-5 ml-100 mr-100 mt-10 mb-10 text-center rounded-full'>
            <p className='m-3'>My favorite subject</p>
            <p className='m-3'>No.1 : {props.no1}</p>
            <p className='m-3'>No.2 : {props.no2}</p>
            <p className='m-3'>No.3 : {props.no3}</p>
        </div>
    </>
  )
}

export default FavSub
