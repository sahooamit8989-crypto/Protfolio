import React from 'react'
import './Campus.css'
import gallery_1 from '../../assets/javas.jpg'
import gallery_2 from '../../assets/js.png'
import gallery_3 from '../../assets/mern.png'
import gallery_4 from '../../assets/dsa.png'
import white_arrow from '../../assets/edusity_assets/white-arrow.png'

const Campus = () => {
  return (
    <div className='campus'>
        <div className="gallery">
            <img src={gallery_1} alt="" />
            <img src={gallery_2} alt="" />
            <img src={gallery_3} alt="" />
            <img src={gallery_4} alt="" />
        </div>
        <button className='btn dark-btn'>See more here <img src={white_arrow} alt=''/></button>

    </div>
  )
}

export default Campus