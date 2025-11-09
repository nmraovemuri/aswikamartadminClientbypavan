import React from 'react'
import { FiEye, FiPlus, FiBook } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import topTost from '@/utils/topTost';

const ProductsViewHeader = () => {
    const handleClick = () => {
        topTost()
    };
    return (
        <div className="d-flex align-items-center gap-2 page-header-right-items-wrapper">
            {/* <a href="#" className="btn btn-icon btn-light-brand" onClick={handleClick}>
                <FiStar size={16} />
            </a>
            <a href="#" className="btn btn-icon btn-light-brand">
                <FiEye size={16} className='me-2' />
                <span>Follow</span>
            </a> */}
             <Link to="/products/list" className="btn btn-primary">
                <FiBook size={16} className='me-2' />
                <span>All Products</span>
            </Link>
            <Link to="/products/create" className="btn btn-primary">
                <FiPlus size={16} className='me-2' />
                <span>Create Product</span>
            </Link>
        </div>
    )
}

export default ProductsViewHeader