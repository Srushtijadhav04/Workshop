import React from 'react'

function Contact() {
  return (
    <div>
      <div className="container my-3">
        <div className="row align-items-center">
          <div className="col-md-6">
          <h2 className='text-muted'> Contact</h2>
          <form>
              <div className="mb-3">
                <label htmlFor="Username" className="form-label">
                  Enter Username
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="Username"
                  aria-describedby="emailHelp"
                  placeholder="Username "
                  autoComplete="off"
                />
              </div>
               
              <div className="mb-3">
                <label htmlFor="Email" className="form-label">
                  Enter Email Address
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="Email"
                  aria-describedby="emailHelp"
                  placeholder="Email Address"
                  autoComplete="off"
                />
              </div>
              
              <div className="mb-3">
                <label htmlFor="mob" className="form-label">
                  Enter Mobile Number
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="mob"
                  aria-describedby="emailHelp"
                  placeholder="Mobile Number"
                  autoComplete="off"
                />
              </div>
              
               
              <div className="mb-3">
                <label htmlFor="Msg" className="form-label">
                  Enter Message
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="msg"
                  aria-describedby="emailHelp"
                  placeholder="Your Message"
                  autoComplete="off"
                />
              </div>
              <button type="submit" className="btn btn-primary">
                Send message
              </button>

              <button className="btn btn-secondary ms-2">Clear</button>
          </form>
          </div>
          <div className="col-md-6">
            <img
            src="imgs/img4.jpg"
            className="img-fluid img-thumbnail shadow"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact