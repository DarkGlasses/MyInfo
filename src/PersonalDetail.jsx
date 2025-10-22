import React from 'react'

const PersonalDetail = (props) => {
  return (
    <>
        <div className='bg-black text-white p-5 ml-100 mr-100 mt-10 text-center rounded-full'>
                <p className='m-3'>Name : {props.name}</p>
                <p className='m-3'>Nick name : {props.nickName}</p>
                <p className='m-3'>Age : {props.age}</p>
                <p className='m-3'>Born : {props.born}</p>
                <p className='m-3'>Hobby : {props.hobby}</p>
                <p className='m-3'>Hate : {props.hate}</p>                         
        </div>
    </>
  )
}

export default PersonalDetail
