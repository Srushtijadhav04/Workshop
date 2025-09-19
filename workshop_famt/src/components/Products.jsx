import React from 'react'

function Products(props) {
    return (
        <div>
            <div className='container d-flex justify-content-between'>
                <div className='row'>
                    <div className='col-3'>
                        <div className="card" style={{ width: '15rem' }}>
                            <img src={props.imgSrc} className="card-img-top" alt="..." />
                            <div className="card-body">
                                <h5 className="card-title">{props.title}</h5>
                                <p className="card-text">
                                    {props.text}
                                </p>
                                <a href="#" className="btn btn-primary">Explore</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div >
    )
}

export default Products
