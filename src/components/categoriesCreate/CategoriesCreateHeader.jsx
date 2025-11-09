import React from 'react'
import { FiBook } from 'react-icons/fi'
import { Link } from 'react-router-dom';

const CategoriesCreateHeader = () => {
    const handleClick = () => {
        topTost()
    };
    return (
        <div className="d-flex align-items-center gap-2 page-header-right-items-wrapper">
            {/* <a href="#" className="btn btn-light-brand" onClick={handleClick}>
                <FiLayers size={16} className='me-2' />
                <span>Save as Draft</span>
            </a> */}
            <Link to="/categories/list" className="btn btn-primary" onClick={handleClick}>
                <FiBook size={16} className='me-2' />
                <span>All Categories</span>
            </Link>
        </div>
    )
}

export default CategoriesCreateHeader