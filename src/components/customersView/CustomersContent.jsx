import React, { useEffect } from 'react'
import { BsPatchCheckFill, BsXCircleFill } from 'react-icons/bs'
import { FiEdit, FiMail, FiMapPin, FiPhone, FiTrash2, FiFileText,FiBox ,FiInfo } from 'react-icons/fi'
import Profile from '../widgetsList/Profile'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useCategoryDetailsByIdQuery, useDeleteCategoryMutation } from 'src/services/categoriesApi'
import { toast } from 'react-toastify'
import { useDeleteCustomerByAdminMutation, useGetCustomerDetailsByIdQuery } from 'src/services/customerApi'

const CustomersContent = () => {
    var {id}=useParams()
    var {isLoading,data,refetch }=useGetCustomerDetailsByIdQuery(id)
    console.log("data",data)
    var [deleteCustomerFn]=useDeleteCustomerByAdminMutation()
    var navigate=useNavigate()
    const strongStyle = {
        color: '#283c50',
        textDecoration: 'none',
        fontWeight: 600,
        transition: 'all 0.3s ease',
        };
    const createdOnLocal = new Date(data?.customer_details?.created_on).toLocaleString('en-IN', {
        timeZone: 'Asia/Kolkata',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        })
    const lastLoginOnLocal = new Date(data?.customer_details?.last_login).toLocaleString('en-IN', {
        timeZone: 'Asia/Kolkata',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        })
    useEffect(() => {
        refetch(); 
    }, [id]);
    const handleCategoryDelete=async()=>
    {
        if (window.confirm("Are you sure you want to delete this customer?")) {
        try {
        const response=await deleteCustomerFn(id).unwrap();
        if(response.status === 'failed')
        {
            toast.error("You cannot delete..It have asm_customer_shipping_address ")
        }
        else{
            toast.success("Customer deleted successfully.");
            //refetch()
            navigate("/customers/list",{ state: { refresh: true } }); 
        }
        } catch (error) {
        console.error("Failed to delete customer:", error);
        toast.error("Failed to delete customer. ");
        }
  }
    }
    return (
        <>
        {
           isLoading && <b> Loading ...</b>
        }
        {
          !isLoading && data?.customer_details &&(
            <div key={data?.customer_details.customer_id || index}>
            {/* <div className="col-xxl-4 col-xl-6">
               <div className="card stretch stretch-full">
                 <div className="card-body">
                        <img src={`${cat.category_img}`} alt="img" className="img-fluid  w-100 rounded-0" style={{ display: 'block', objectFit: 'cover' }}/>
                    </div>           
                </div>
            </div> */}
            <div className="card stretch stretch-full">
                    <div className="card-body">
                        <div className="mb-4 text-center">
                                        <div className="wd-150 ht-150 mx-auto mb-3 position-relative">
                                            <div className="avatar-image wd-150 ht-150 border border-5 border-gray-3">
                                                <img src="/images/users/user.png" alt="img" className="img-fluid" />
                                            </div>
                                            <div className="wd-10 ht-10 text-success rounded-circle position-absolute translate-middle" style={{ top: "76%", right: "10px" }}>
                                               {data?.customer_details.is_active === 1 ? (
                                                    <BsPatchCheckFill size={16} className="text-success" />
                                                    ) : (
                                                    <BsXCircleFill size={16} className="text-danger" />
                                                    )}
                                                
                                            </div>
                                        </div>
                                        <div className="mb-4">
                                            <div className="fs-14 fw-bold d-block"> {data?.customer_details.username}</div>
                                            
                                        </div>
                        </div>
                        <div className="row">
                            <div className="col-xxl-6 col-xl-6">
                                <ul className="list-unstyled mb-4">
                                        <li className="hstack justify-content-between mb-4">
                                            <span className="text-muted fw-medium hstack gap-3"><FiFileText  size={16} />Full Name</span>
                                            <div className="float-end"><strong style={strongStyle}>{data?.customer_details.first_name+" "+data?.customer_details.last_name}</strong></div>
                                        </li>
                                        <li className="hstack justify-content-between mb-4">
                                            <span className="text-muted fw-medium hstack gap-3"><FiMail size={16} />Email Id</span>
                                            <div className="float-end"><strong style={strongStyle}>{data?.customer_details.email_id}</strong></div>
                                        </li>
                                        <li className="hstack justify-content-between mb-4">
                                            <span className="text-muted fw-medium hstack gap-3"><FiPhone size={16} />Mobile</span>
                                            <div className="float-end"><strong style={strongStyle}>{data?.customer_details.mobile}</strong></div>
                                        </li>
                                        <li className="hstack justify-content-between mb-4">
                                            <span className="text-muted fw-medium hstack gap-3"><FiMapPin size={16} />Location</span>
                                            <div className="float-end"><strong style={strongStyle}>{data?.customer_details.location}</strong></div>
                                        </li>
                                        <li className="hstack justify-content-between mb-4">
                                            <span className="text-muted fw-medium hstack gap-3"><FiBox size={16} />Source App</span>
                                            <div className="float-end"><strong style={strongStyle}>{data?.customer_details.source_app==="W"?"Web":"Phone"}</strong></div>
                                        </li>
                                </ul>
                            </div>
                            <div className="col-xxl-6 col-xl-6">
                                <ul className="list-unstyled mb-4">
                                        <li className="hstack justify-content-between mb-4">
                                            <span className="text-muted fw-medium hstack gap-3"><FiInfo size={16} />Email Id Verified</span>
                                            <div className="float-end"><strong style={strongStyle}>{data?.customer_details.email_id_verified===1?"Active":"Disactive"}</strong></div>
                                        </li>
                                        <li className="hstack justify-content-between mb-4">
                                            <span className="text-muted fw-medium hstack gap-3"><FiInfo size={16} />Phone Verified</span>
                                            <div className="float-end"><strong style={strongStyle}>{data?.customer_details.phone_verified===1?"Active":"Disactive"}</strong></div>
                                        </li>
                                        <li className="hstack justify-content-between mb-4">
                                            <span className="text-muted fw-medium hstack gap-3"><FiBox size={16} />Created At</span>
                                            <div className="float-end"><strong style={strongStyle}>{createdOnLocal}</strong></div>
                                        </li>
                                         <li className="hstack justify-content-between mb-4">
                                            <span className="text-muted fw-medium hstack gap-3"><FiBox size={16} />Last Login</span>
                                            <div className="float-end"><strong style={strongStyle}>{lastLoginOnLocal}</strong></div>
                                        </li>
                                        
                                        <li className="hstack justify-content-between mb-0">
                                            <span className="text-muted fw-medium hstack gap-3"><FiInfo size={16} />Status</span>
                                            <div className="float-end"><strong style={strongStyle}>{data?.customer_details.is_active===1?"Active":"Disactive"}</strong></div>
                                        </li>
                                    </ul>
                            </div>
                        </div>
                                    
                                    <div className="d-flex gap-2 text-center pt-4">
                                        <button onClick={handleCategoryDelete} className="w-50 btn btn-light-brand">
                                            <FiTrash2 size={16} className='me-2' />
                                            <span>Delete</span>
                                        </button>
                                        <Link to={`/customers/edit/${id}`} className="w-50 btn btn-primary">
                                            <FiEdit size={16} className='me-2' />
                                            <span>Edit Profile</span>
                                        </Link>
                                    </div>
                                </div>
                    
                </div>
            
            </div>
            )
          }
        </>
    )
}

export default CustomersContent