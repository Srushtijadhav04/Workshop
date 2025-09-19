import React from 'react'
import { Link } from 'react-router-dom'

function Login() {
  return (
    <div>
        <section className="h-100 gradient-form" style={{backgroundColor: '#eee'}}>
  <div className="container py-5 h-100">
    <div className="row d-flex justify-content-center align-items-center h-100">
      <div className="col-xl-10">
        <div className="card rounded-3 text-black">
          <div className="row g-0">
            <div className="col-lg-6">
              <div className="card-body p-md-5 mx-md-4">
                <div className="text-center">
                  <img src="./imgs/img9.jpeg" style={{width: 85, height:50}} alt="logo" />
                  <h4 className="mt-1 mb-5 pb-1">Login Page</h4>
                </div>
                <form>
                  <p>Please login to your account</p>
                  <div data-mdb-input-init className="form-outline mb-4">
                    <input type="email" id="form2Example11" className="form-control" placeholder="Username or Email address" />
                    <label className="form-label" htmlFor="form2Example11">Username</label>
                  </div>
                  <div data-mdb-input-init className="form-outline mb-4">
                    <input type="password" id="form2Example22" className="form-control" />
                    <label className="form-label" htmlFor="form2Example22">Password</label>
                  </div>
                  <div className="text-center pt-1 mb-5 pb-1">
                    <button data-mdb-button-init data-mdb-ripple-init style={{ fontSize: "20px", padding: "12px 30px" }} className="btn btn-primary btn-block fa-lg gradient-custom-2 mb-3" type="button">Log
                      in</button>
                    <a className="text-muted" href="#!">Forgot password?</a>
                  </div>
                  <div className="d-flex align-items-center justify-content-center pb-4">
                    <p className="mb-0 me-2">Don't have an account?</p>
                    <Link to="/register">
                    <button type="button" data-mdb-button-init data-mdb-ripple-init className="btn btn-outline-danger">Create new</button>
                    </Link>
                  </div>
                </form>
              </div>
            </div>
             
            < div className="col-lg-6 d-flex align-items-center gradient-custom-2"> 
              <img 
                src="./imgs/img8.jpg" 
                alt="Login visual" 
                className="w-100 h-100"
                style={{objectFit: 'cover'}}
              />
              
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

    </div>
  )
}

export default Login