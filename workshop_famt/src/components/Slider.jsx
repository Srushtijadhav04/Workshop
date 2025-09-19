import React from 'react';

function Slider() {
  const sliderStyle = {
    height: '100vh',
    width: '100%',
    overflow: 'hidden'
  };

  const carouselItemStyle = {
    height: '100%'
  };

  const imageStyle = {
    objectFit: 'cover',
    height: '100%',
    width: '100%'
  };

  return (
    <div style={sliderStyle}>
      <div id="carouselExample" className="carousel slide carousel-fade" data-bs-ride="carousel" style={{height: '100%'}}>
        <div className="carousel-inner" style={{height: '100%'}}>
          <div className="carousel-item active" style={carouselItemStyle}>
            <img src="./imgs/img12.jpg" style={imageStyle} alt="Travel destination" />
          </div>
          <div className="carousel-item" style={carouselItemStyle}>
            <img src="./imgs/img13.jpg" style={imageStyle} alt="Travel destination" />
          </div>
          <div className="carousel-item" style={carouselItemStyle}>
            <img src="./imgs/img14.jpg" style={imageStyle} alt="Travel destination" />
          </div>
        </div>
        <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true" />
          <span className="visually-hidden">Previous</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true" />
          <span className="visually-hidden">Next</span>
        </button>
      </div>
    </div>
  );
}

export default Slider;