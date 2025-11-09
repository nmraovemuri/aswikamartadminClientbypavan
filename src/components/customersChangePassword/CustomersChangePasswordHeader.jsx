import React from 'react'
import { FiBook } from 'react-icons/fi'
import { Link } from 'react-router-dom';

const CustomersChangePasswordHeader = () => {
    const handleClick = () => {
        topTost()
    };
    return (
        <div className="d-flex align-items-center gap-2 page-header-right-items-wrapper">
            {/* <a href="#" className="btn btn-light-brand" onClick={handleClick}>
                <FiLayers size={16} className='me-2' />
                <span>Save as Draft</span>
            </a> */}
            <Link to="/customers/list" className="btn btn-primary" onClick={handleClick}>
                <FiBook size={16} className='me-2' />
                <span>All Customers</span>
            </Link>
        </div>
    )
}

export default CustomersChangePasswordHeader