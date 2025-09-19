import React from 'react'

function Footer() {
  return (
    <div>
     
<div className="blockcode">
  <div className="header"></div>
  <footer className="page-footer shadow">
    <div className="d-flex flex-column mx-auto py-5" style={{width: '80%'}}>
      <div className="d-flex flex-wrap justify-content-between">
        <div>
          <a href="/#" className="d-flex align-items-center p-0 text-dark">
            <img alt="logo" src="./imgs/logo.jpg" width="30px" />
            <span className="ms-3 h5 font-weight-bold">Devwares</span>
          </a>
          <p className="my-3" style={{width: 250}}>
            We are creating High Quality Resources and tools to Aid developers during the
            developement of their projects
          </p>
        </div>
        <div>
          <p className="h5 mb-4" style={{fontWeight: 600}}>Devwares</p>
          <ul className="p-0" style={{listStyle: 'none', cursor: 'pointer'}}>
            <li className="my-2">
              <a className="text-dark" href="/">Resources</a>
            </li>
            <li className="my-2">
              <a className="text-dark" href="/">About Us</a>
            </li>
            <li className="my-2">
              <a className="text-dark" href="/">Contact</a>
            </li>
            <li className="my-2"><a className="text-dark" href="/">Blog</a></li>
          </ul>
        </div>
        <div>
          <p className="h5 mb-4" style={{fontWeight: 600}}>Help</p>
          <ul className="p-0" style={{listStyle: 'none', cursor: 'pointer'}}>
            <li className="my-2">
              <a className="text-dark" href="/">Support</a>
            </li>
            <li className="my-2">
              <a className="text-dark" href="/">Sign Up</a>
            </li>
            <li className="my-2">
              <a className="text-dark" href="/">Sign In</a>
            </li>
          </ul>
        </div>
        <div>
          <p className="h5 mb-4" style={{fontWeight: 600}}>Help</p>
          <ul className="p-0" style={{listStyle: 'none', cursor: 'pointer'}}>
            <li className="my-2">
              <a className="text-dark" href="/">Support</a>
            </li>
            <li className="my-2">
              <a className="text-dark" href="/">Sign Up</a>
            </li>
            <li className="my-2">
              <a className="text-dark" href="/">Sign In</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="text-center mt-4">
        <div className="mb-4">
          <button className="btn btn-dark btn-flat p-2">
            <i className="fa fa-facebook" />
          </button>
          <button className="btn btn-dark btn-flat p-2">
            <i className="fa fa-twitter" />
          </button>
          <button className="btn btn-dark btn-flat p-2">
            <i className="fa fa-instagram" />
          </button>
        </div>
        <small>© Devwares, 2020. All rights reserved.</small>
      </div>
    </div>
  </footer>
</div>

    </div>
  )
}

export default Footer

