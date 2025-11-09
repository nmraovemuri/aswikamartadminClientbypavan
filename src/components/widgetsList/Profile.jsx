import React from 'react'
import { BsPatchCheckFill, BsXCircleFill } from 'react-icons/bs'
//import { BsXCircleFill } from 'react-icons/bs';
import { FiEdit, FiMail, FiMapPin, FiPhone, FiTrash2, FiFileText,FiBox ,FiInfo } from 'react-icons/fi'
import { useParams } from 'react-router-dom'
import { useCategoryDetailsByIdQuery } from 'src/services/categoriesApi'

const Profile = () => {
    var {id}=useParams()
      var {isLoading,data}=useCategoryDetailsByIdQuery(id)
      //console.log(data)
    return (
        <>
         {
            isLoading && <b> Loading ...</b>
        }
        {
         !isLoading && (
           data?.data?.map((cat)=>(
                   
            <div className="card stretch stretch-full">
                <div className="card-body">
                    <div className="mb-4 text-center">
                        <div className="wd-150 ht-150 mx-auto mb-3 position-relative">
                            <div className="avatar-image wd-150 ht-150 border border-5 border-gray-3">
                                <img src={`${cat.category_img}`} alt="img" className="img-fluid" />
                            </div>
                            <div className="wd-10 ht-10 text-success rounded-circle position-absolute translate-middle" style={{ top: "76%", right: "10px" }}>
                               {cat.status === 1 ? (
                                    <BsPatchCheckFill size={16} className="text-success" />
                                    ) : (
                                    <BsXCircleFill size={16} className="text-danger" />
                                    )}
                                
                            </div>
                        </div>
                        <div className="mb-4">
                            <div className="fs-14 fw-bold d-block"> {cat.category_name}</div>
                            
                        </div>
                    </div>
                    <ul className="list-unstyled mb-4">
                        <li className="hstack justify-content-between mb-4">
                            <span className="text-muted fw-medium hstack gap-3"><FiFileText  size={16} />Category Distription</span>
                            <a href="#" className="float-end">{cat.category_description}</a>
                        </li>
                        <li className="hstack justify-content-between mb-4">
                            <span className="text-muted fw-medium hstack gap-3"><FiBox size={16} />Nuber of Prodcuts</span>
                            <a href="#" className="float-end">{cat.productcount}</a>
                        </li>
                        <li className="hstack justify-content-between mb-0">
                            <span className="text-muted fw-medium hstack gap-3"><FiInfo size={16} />Status</span>
                            <a href="#" className="float-end">{cat.status===1?"Active":"Disactive"}</a>
                        </li>
                    </ul>
                    <div className="d-flex gap-2 text-center pt-4">
                        <a href="#" className="w-50 btn btn-light-brand">
                            <FiTrash2 size={16} className='me-2' />
                            <span>Delete</span>
                        </a>
                        <a href="#" className="w-50 btn btn-primary">
                            <FiEdit size={16} className='me-2' />
                            <span>Edit Profile</span>
                        </a>
                    </div>
                </div>
            </div>
           ))
            )
        }
        </>

    )
}

export default Profile