import React from 'react'

function PageNotFound() {
  return (
    <div>
        <div className='pnf'>
            <div className='pnf-title'>
                <h1>404</h1>
                <h2>Opps! Page Not Found</h2>
            </div>
        </div>
        <Link to="/">Back</Link>
    </div>
  )
}

export default PageNotFound