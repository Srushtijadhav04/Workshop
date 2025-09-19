import React from 'react'
import { Link } from 'react-router-dom'

function Header() {
  return (
    <div>
     
          <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container-fluid">
              <a className="navbar-brand" href="#">WanderSphere</a>
              <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                <span className="navbar-toggler-icon" />
              </button>
              <div className="collapse navbar-collapse" id="navbarSupportedContent">
                <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
                  <li className="nav-item">
                    <Link className="nav-link active" aria-current="page" to="/">Home</Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to="/about">About</Link>
                  </li>
                   
                  <li className="nav-item">
                    <Link className="nav-link" aria-disabled="true" to="/services">Services</Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" aria-disabled="true" to="/contact">Contact us</Link>
                  </li>
                </ul>
                <form className="d-flex" role="search">
            <Link to="/login">
           <button className="btn btn-outline-primary me-2" type="button">Login</button>
          </Link>
          <Link to="/register">
          <button className="btn btn-outline-success" type="button">Register</button>
         </Link>
</form>

                  
              </div>
            </div>
          </nav>
       
  
    </div >
  )
}

export default Header
