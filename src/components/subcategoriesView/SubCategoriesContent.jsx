import React, { useEffect } from 'react'
import { BsPatchCheckFill, BsXCircleFill } from 'react-icons/bs'
import { FiEdit, FiMail, FiMapPin, FiPhone, FiTrash2, FiFileText,FiBox ,FiInfo } from 'react-icons/fi'
import Profile from '../widgetsList/Profile'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useDeleteSubCategoryMutation, useSubcategoryDetailsByIdQuery } from 'src/services/subcategoriesApi'

const SubCategoriesContent = () => {
    var {id}=useParams()
    var {isLoading,data,refetch }=useSubcategoryDetailsByIdQuery(id)
    //console.log("sub cat",data)
    var [deleteSubCatFn]=useDeleteSubCategoryMutation()
    var navigate=useNavigate()
    const strongStyle = {
        color: '#283c50',
        textDecoration: 'none',
        fontWeight: 600,
        transition: 'all 0.3s ease',
        };
    useEffect(() => {
        refetch(); 
    }, [id]);
    const handleSubCategoryDelete=async()=>
    {
        if (window.confirm("Are you sure you want to delete this subcategory?")) {
        try {
        const response=await deleteSubCatFn(id).unwrap();
        if (response.status === "failed") {
            toast.error("You Cannot delete.. this is parent row for products,first delete related products");
        } else {
            toast.success('SubCategory Deleted successfully...');
            navigate("/subcategories/list",{ state: { refresh: true } });
        }
        
        } catch (error) {
        console.error("Failed to delete subcategory:", error);
        toast.error("Failed to delete subcategory. It may have linked products.");
        }
  }
    }
    return (
        <>
        {
           isLoading && <b> Loading ...</b>
        }
        {
          !isLoading && 
           data?.data?.map((subcat)=>(
            <div className="row" key={subcat.id || index}>
            <div className="col-xxl-4 col-xl-6">
               <div className="card stretch stretch-full">
                 <div className="card-body">
                        <img src={`${subcat.sc_img_inner}`} alt="img" className="img-fluid  w-100 rounded-0" style={{ display: 'block', objectFit: 'cover' }}/>
                    </div>           
                </div>
            </div>
            <div className="col-xxl-8 col-xl-6">
                <div className="card stretch stretch-full">
                    <div className="card-body">
                                    <div className="mb-4 text-center">
                                        <div className="wd-150 ht-150 mx-auto mb-3 position-relative">
                                            <div className="avatar-image wd-150 ht-150 border border-5 border-gray-3">
                                                <img src={`${subcat.sc_img_home}`} alt="img" className="img-fluid" />
                                            </div>
                                            <div className="wd-10 ht-10 text-success rounded-circle position-absolute translate-middle" style={{ top: "76%", right: "10px" }}>
                                               {subcat.status === 1 ? (
                                                    <BsPatchCheckFill size={16} className="text-success" />
                                                    ) : (
                                                    <BsXCircleFill size={16} className="text-danger" />
                                                    )}
                                                
                                            </div>
                                        </div>
                                        <div className="mb-4">
                                            <div className="fs-14 fw-bold d-block"> {subcat.sub_category_name}</div>
                                            
                                        </div>
                                    </div>
                                    <ul className="list-unstyled mb-4">
                                        <li className="hstack justify-content-between mb-4">
                                            <span className="text-muted fw-medium hstack gap-3"><FiFileText  size={16} />Related Category Name</span>
                                            <div className="float-end"><strong style={strongStyle}>{subcat.category_name}</strong></div>
                                        </li>
                                        {/* <li className="hstack justify-content-between mb-4">
                                            <span className="text-muted fw-medium hstack gap-3"><FiBox size={16} />Nuber of Prodcuts</span>
                                            <div className="float-end"><strong style={strongStyle}>{cat.productcount}</strong></div>
                                        </li> */}
                                        <li className="hstack justify-content-between mb-4">
                                            <span className="text-muted fw-medium hstack gap-3"><FiBox size={16} />Created At</span>
                                            <div className="float-end"><strong style={strongStyle}>{subcat.created_date}</strong></div>
                                        </li>
                                        <li className="hstack justify-content-between mb-4">
                                            <span className="text-muted fw-medium hstack gap-3"><FiBox size={16} />Updated at</span>
                                            <div className="float-end"><strong style={strongStyle}>{subcat.updated_date}</strong></div>
                                        </li>
                                        <li className="hstack justify-content-between mb-0">
                                            <span className="text-muted fw-medium hstack gap-3"><FiInfo size={16} />Status</span>
                                            <div className="float-end"><strong style={strongStyle}>{subcat.status===1?"Active":"Disactive"}</strong></div>
                                        </li>
                                    </ul>
                                    <div className="d-flex gap-2 text-center pt-4">
                                        <button onClick={handleSubCategoryDelete} className="w-50 btn btn-light-brand">
                                            <FiTrash2 size={16} className='me-2' />
                                            <span>Delete</span>
                                        </button>
                                        <Link to={`/subcategories/edit/${id}`} className="w-50 btn btn-primary">
                                            <FiEdit size={16} className='me-2' />
                                            <span>Edit Profile</span>
                                        </Link>
                                    </div>
                                </div>
                    
                </div>
            </div>
            </div>
            ))
          }
        </>
    )
}

export default SubCategoriesContent