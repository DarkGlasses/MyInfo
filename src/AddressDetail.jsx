import React from 'react'

const AddressDetail = (props) => {
  return (
    <>
        <div className='bg-white text-black p-5 ml-100 mr-100 mt-10 text-center rounded-full'>
            <p className='m-3'>No. : {props.no}</p>
            <p className='m-3'>Gungwad : {props.gungwad}</p>
            <p className='m-3'>Oumper : {props.oumper}</p>
            <p className='m-3'>Tumbon : {props.tumbon}</p>
            <p className='m-3'>Mail address : {props.mail}</p>
        </div>
    </>
  )
}

export default AddressDetail
