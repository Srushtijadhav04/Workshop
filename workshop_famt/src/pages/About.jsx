import React from 'react'

function About() {
  return (
    <div>
      <div className='container my-5'>
        <div className='row align-items-center'>
          <div className='col-md-6 mb-4 mb-md-0'>
            <img
            src='./imgs/img3.jpg'
            alt='About us'
            className="img-fluid rounded shadow"
            />
            </div>
           <div className="col-md-6">
             <h2 className="mb-3">About Us</h2>
             <p>
               At WanderSphere, we believe that travel has the power to transform lives, 
              broaden perspectives, and create lasting memories. Our mission is to make 
              world exploration accessible, enjoyable, and meaningful for everyone. 
              Whether you're seeking adventure, relaxation, or cultural immersion, we're 
              here to guide you every step of the way.
               We partner with trusted local guides and ethical tourism operators to 
              ensure that your travels are not only memorable but also sustainable and 
              respectful to local communities and environments.
                

             </p>
             <button className="btn btn-primary mt-3">Learn More</button>
           </div>
            
          
        </div>
      </div>

    </div>
  )
}

export default About