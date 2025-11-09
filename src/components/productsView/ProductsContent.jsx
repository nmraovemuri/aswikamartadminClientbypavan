import React, { useEffect } from 'react'
import { BsPatchCheckFill, BsXCircleFill } from 'react-icons/bs'
import { FiEdit, FiMail, FiMapPin, FiPhone, FiTrash2, FiFileText,FiBox ,FiInfo } from 'react-icons/fi'
import Profile from '../widgetsList/Profile'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useDeleteProductUnitDetailsMutation, useGetProductDetailsByIdQuery } from 'src/services/productsApi'

const ProductsContent = () => {
    var {id,unitId}=useParams()
    var {isLoading,data,refetch }=useGetProductDetailsByIdQuery({id,unitId})
    var [deleteProductFn]=useDeleteProductUnitDetailsMutation()
    var navigate=useNavigate()
    console.log("data",data)
    //console.log("unitId",unitId)
    const strongStyle = {
        color: '#283c50',
        textDecoration: 'none',
        fontWeight: 600,
        transition: 'all 0.3s ease',
        };
    useEffect(() => {
        refetch(); 
    }, [id]);
    const handleCategoryDelete=async()=>
    {
        if (window.confirm("Are you sure you want to delete this product?")) {
        try {
        const response=await deleteProductFn({id,unitId}).unwrap();
        if(response.status === 'failed')
        {
            toast.error("You cannot delete..")
        }
        else{
            toast.success("product deleted successfully.");
            //refetch()
            navigate("/products/list",{ state: { refresh: true } }); 
        }
        } catch (error) {
        console.error("Failed to delete product:", error);
        toast.error("Failed to delete product..");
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
           data?.data?.map((cat)=>(
            <div className="row" key={cat.product_id || index}>
            <div className="col-xxl-7 col-xl-6">
               <div className="card stretch stretch-full">
                 <div className="card-body">
                    <center>
                        <img src={`${cat.product_img_400}`} alt="img" className="img-fluid  w-50 rounded-0" style={{ display: 'block', objectFit: 'cover' }}/>
                    </center>
                    {/* <div className="mb-4 text-center">
                                        <div className="wd-150 ht-150 mx-auto mb-3 position-relative">
                                            <div className="avatar-image wd-150 ht-150 border border-5 border-gray-3">
                                                <img src={`${cat.product_img_200}`} alt="img" className="img-fluid" />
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
                                            <div className="fs-14 fw-bold d-block"> {cat.product_name}</div>
                                            
                                        </div>
                                </div> */}
                                <br></br>
                    <ul className="list-unstyled mb-4">
                        <li className="hstack justify-content-between mb-4">
                            <span className="text-muted fw-medium hstack gap-3"><FiFileText  size={16} />Product First Distription</span>
                        </li>
                        <li className="hstack justify-content-between mb-4">
                            <div className="float-end"><strong style={strongStyle}>{cat.description_fst}</strong></div>
                        </li>
                        <li className="hstack justify-content-between mb-4">
                            <span className="text-muted fw-medium hstack gap-3"><FiFileText  size={16} />Product Second Distription</span>
                        </li>
                        <li className="hstack justify-content-between mb-4">
                            <div className="float-end"><strong style={strongStyle}>{cat.description_snd}</strong></div>
                        </li>
                    </ul>               
                </div>           
                </div>
            </div>
            <div className="col-xxl-5 col-xl-6">
                <div className="card stretch stretch-full">
                    <div className="card-body">
                                    <div className="mb-4 text-center">
                                        <div className="wd-150 ht-150 mx-auto mb-3 position-relative">
                                            <div className="avatar-image wd-150 ht-150 border border-5 border-gray-3">
                                                <img src={`${cat.product_img_200}`} alt="img" className="img-fluid" />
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
                                            <div className="fs-14 fw-bold d-block"> {cat.product_name}</div>
                                            
                                        </div>
                                    </div>
                                    <ul className="list-unstyled mb-4">
                                        {/* <li className="hstack justify-content-between mb-4">
                                            <span className="text-muted fw-medium hstack gap-3"><FiFileText  size={16} />Category Distription</span>
                                            <div className="float-end"><strong style={strongStyle}>{cat.description_fst}</strong></div>
                                        </li> */}
                                        <li className="hstack justify-content-between mb-4">
                                            <span className="text-muted fw-medium hstack gap-3"><FiBox size={16} />Product Brand</span>
                                            <div className="float-end"><strong style={strongStyle}>{cat.product_brand}</strong></div>
                                        </li>
                                        <li className="hstack justify-content-between mb-4">
                                            <span className="text-muted fw-medium hstack gap-3"><FiBox size={16} />Quantity</span>
                                            <div className="float-end"><strong style={strongStyle}>{cat.unit_value} {cat.unit_type} </strong></div>
                                        </li>
                                        <li className="hstack justify-content-between mb-4">
                                            <span className="text-muted fw-medium hstack gap-3"><FiBox size={16} />MRP</span>
                                            <div className="float-end"><strong style={strongStyle}>₹ {(cat.mrp).toFixed(2)}</strong></div>
                                        </li>
                                        <li className="hstack justify-content-between mb-4">
                                            <span className="text-muted fw-medium hstack gap-3"><FiBox size={16} />Selling Price</span>
                                            <div className="float-end"><strong style={strongStyle}>₹ {(cat.sale_price).toFixed(2)}</strong></div>
                                        </li>
                                        <li className="hstack justify-content-between mb-4">
                                            <span className="text-muted fw-medium hstack gap-3"><FiBox size={16} />GST Slab</span>
                                            <div className="float-end"><strong style={strongStyle}>₹{cat.gst_slab}</strong></div>
                                        </li>
                                        <li className="hstack justify-content-between mb-4">
                                            <span className="text-muted fw-medium hstack gap-3"><FiBox size={16} />Discount Amount</span>
                                            <div className="float-end"><strong style={strongStyle}>₹ {(cat.discount_amount).toFixed(2)}</strong></div>
                                        </li>
                                        <li className="hstack justify-content-between mb-4">
                                            <span className="text-muted fw-medium hstack gap-3"><FiBox size={16} />Discount Percentage</span>
                                            <div className="float-end"><strong style={strongStyle}>{cat.discount_percentage}%</strong></div>
                                        </li>
                                        <li className="hstack justify-content-between mb-4">
                                            <span className="text-muted fw-medium hstack gap-3"><FiBox size={16} />Category Name</span>
                                            <div className="float-end"><strong style={strongStyle}>{data?.details?.[0].catName}</strong></div>
                                        </li>
                                        <li className="hstack justify-content-between mb-4">
                                            <span className="text-muted fw-medium hstack gap-3"><FiBox size={16} />Subcategory Name</span>
                                            <div className="float-end"><strong style={strongStyle}>{data?.details?.[0].subCatName}</strong></div>
                                        </li>
                                        <li className="hstack justify-content-between mb-4">
                                            <span className="text-muted fw-medium hstack gap-3"><FiBox size={16} />Created At</span>
                                            <div className="float-end"><strong style={strongStyle}>{cat.created_date}</strong></div>
                                        </li>
                                        <li className="hstack justify-content-between mb-4">
                                            <span className="text-muted fw-medium hstack gap-3"><FiBox size={16} />Updated At</span>
                                            <div className="float-end"><strong style={strongStyle}>{cat.updated_date}</strong></div>
                                        </li>
                                        <li className="hstack justify-content-between mb-4">
                                            <span className="text-muted fw-medium hstack gap-3"><FiBox size={16} />Stock Status</span>
                                            <div className="float-end"><strong style={strongStyle}>{cat.stock_status}</strong></div>
                                        </li>
                                        <li className="hstack justify-content-between mb-0">
                                            <span className="text-muted fw-medium hstack gap-3"><FiInfo size={16} />Status</span>
                                            <div className="float-end"><strong style={strongStyle}>{cat.status===1?"Active":"Disactive"}</strong></div>
                                        </li>
                                    </ul>
                                    <div className="d-flex gap-2 text-center pt-4">
                                        <button onClick={handleCategoryDelete} className="w-50 btn btn-light-brand">
                                            <FiTrash2 size={16} className='me-2' />
                                            <span>Delete</span>
                                        </button>
                                        <Link to={`/products/edit/${id}/${unitId}`} className="w-50 btn btn-primary">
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

export default ProductsContent