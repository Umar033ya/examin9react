import React from 'react'
import './category.css'

function Category({img, text, onClick}) {
  return (
    <>
        <div onClick={onClick} className='category-card'>
             <img src={img} alt="" />
             <h3>{text}</h3>
        </div>
    </>
  )
}

export default Category