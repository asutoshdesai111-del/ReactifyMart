import React from 'react'
import './main.css'
import Shop from '../../commonComponents/shopNow/shop'

function Banner() {
  return (
    <>
    <div className='mainCarousel'>
    <div id="carouselExampleAutoplaying" className="carousel slide">
  <div className="carousel-indicators">
    <button type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide-to="0" className="active slide2" aria-current="true" aria-label="Slide 1"></button>
    <button type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide-to="1" className="slide2" aria-label="Slide 2"></button>
    <button type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide-to="2" className="slide2" aria-label="Slide 3"></button>
  </div>
  <div className="carousel-inner">
    <div className="carousel-item active">
      <div className='row'>
        <div className='col-md-6'>
          <div className='leftWrap'>
          <div className='textContent'>
          <div className='textTitle'>UPTO <span className='span'>70%</span> OFF</div>
          <div className='textHead'>Summer <span className='span'>Sale</span></div>
          <Shop backColor="#E3006D" textColor="white" fontWeight="500"/>
        </div>
          </div>
    
        </div>
        <div className='col-md-6'>
        <div className='imageContent'>
          <img src={`${process.env.PUBLIC_URL}/assets/actors/banner1.png`} alt=''/>
     </div>
        </div>
      </div>
     
  
    </div>
    <div className="carousel-item">
      
    <div className='row'>
        <div className='col-md-6'>
        <div className='textContent'>
          <div className='textTitle'>Get <span className='span'>FREE</span> Delivery on</div>
          <div className='textHead'>Latest <span className="span">Arrivals</span></div>
          <Shop backColor="#E3006D" textColor="white" fontWeight="500"/>
        </div>
        </div>
        <div className='col-md-6'>
        <div className='imageContent'>
      <img src={`${process.env.PUBLIC_URL}/assets/actors/banner2.png`} alt=''/>
     </div>
        </div>
      </div>

    </div>
    <div className="carousel-item">
     
    <div className='row'>
        <div className='col-md-6'>
        <div className='textContent'>
          <div className='textTitle'>Get <span className='span'>Guarantee </span>CashBack</div>
          <div className='textHead'>Sale is <span className='span'>Live</span></div>
          <Shop backColor="#E3006D" textColor="white" fontWeight="500"/>
        </div>
        </div>
        <div className='col-md-6'>
        <div className='imageContent'>
          <img src={`${process.env.PUBLIC_URL}/assets/actors/banner3.png`} alt=''/>
     </div>
        </div>
      </div>

    </div>
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>
    </div>

    </>
  )
}

export default Banner