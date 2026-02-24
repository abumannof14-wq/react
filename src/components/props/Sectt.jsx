import React from 'react'
import group from '../../assets/Group.png'

const Sectt = ({img, tittle, des}) => {
  return (
    <>
       <div className='flex'>
           <div>
              <img src={img} alt="" />
              <h2>{tittle}</h2>
              <p>{des}</p>
           </div>
       </div>
    </>
  )
}

export default Sectt