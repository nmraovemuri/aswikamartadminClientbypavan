import React from 'react'
import { Link } from 'react-router-dom'
import { FiMoreVertical } from 'react-icons/fi'
//import { crmStatisticsData } from '@/utils/fackData/crmStatisticsData'
import getIcon from '@/utils/getIcon'
import { useGetAllCustomersQuery } from 'src/services/customerApi'
import { useGetAllCancelordersQuery, useGetAllClosedordersQuery, useGetAllNewordersQuery, useGetAllProcessingordersQuery } from 'src/services/ordersApi'
import { useGetAllProductsQuery } from 'src/services/productsApi'
import { useGetAllCategoriesQuery } from 'src/services/categoriesApi'
import { useGetAllSubCategoriesQuery } from 'src/services/subcategoriesApi'


const SiteOverviewStatistics = () => {
    var {isLoading:customerLoading,data:customersData}=useGetAllCustomersQuery()
    var {isLoading:productsLoading,data:productsData}=useGetAllProductsQuery()
    var {isLoading:categoriesLoading,data:categoriesData}=useGetAllCategoriesQuery()
    var {isLoading:subcategoriesLoading,data:subcategoriesData}=useGetAllSubCategoriesQuery()
    var {isLoading:newordersLoading,data:newordersData}=useGetAllNewordersQuery()
    var {isLoading:processingordersLoading,data:processingordersData}=useGetAllProcessingordersQuery()
    var {isLoading:closedordersLoading,data:closedorderDta}=useGetAllClosedordersQuery()
    var {isLoading:cancelordersLoading,data:cancelorderDta}=useGetAllCancelordersQuery()

    const totalCustomers = customersData?.customer_details?.length || 0;
    const totalActiveCustomers = customersData?.customer_details?.filter(cust => cust.is_active === 1).length || 0;
    const avgCustomers=totalCustomers > 0 ? ((totalActiveCustomers / totalCustomers) * 100).toFixed(2) : "0.00";

    const totalProducts = productsData?.data?.length || 0;
    const totalActiveProducts = productsData?.data?.filter(prod => prod.status === 1).length || 0;
    const avgProducts=totalProducts > 0 ? ((totalActiveProducts / totalProducts) * 100).toFixed(2) : "0.00";

    const totalCategories = categoriesData?.data?.length || 0;
    const totalActiveCategories = categoriesData?.data?.filter(cat => cat.status === 1).length || 0;
    const avgCategories=totalCategories > 0 ? ((totalActiveCategories / totalCategories) * 100).toFixed(2) : "0.00";

    const totalSubCategories = subcategoriesData?.data?.length || 0;
    const totalActiveSubCategories = subcategoriesData?.data?.filter(cat => cat.status === 1).length || 0;
    const avgSubCategories=totalCategories > 0 ? ((totalActiveSubCategories / totalSubCategories) * 100).toFixed(2) : "0.00";


    const totalneworders=newordersData?.ordersList?.length || 0;
    const totalprocessingorders=processingordersData?.ordersList?.length || 0;
    const totalclosedorders=closedorderDta?.ordersList?.length || 0;
    const totalcancelorders=cancelorderDta?.ordersList?.length || 0;
    const totalorders=totalneworders+totalprocessingorders+totalclosedorders+totalcancelorders;

    const avgNeworders=totalneworders > 0 ? ((totalneworders / totalorders) * 100).toFixed(2) : "0.00";
    const avgProcessingorders=totalprocessingorders > 0 ? ((totalprocessingorders / totalorders) * 100).toFixed(2) : "0.00";
    const avgclosedorders=totalclosedorders > 0 ? ((totalclosedorders / totalorders) * 100).toFixed(2) : "0.00";
    const avgcancelorders=totalcancelorders > 0 ? ((totalcancelorders / totalorders) * 100).toFixed(2) : "0.00";

     const crmStatisticsData = [
    {
        id: 1,
        title: "Active Customers",
        total_number: totalCustomers.toString(),
        completed_number: totalActiveCustomers.toString(),
        progress:avgCustomers+"%",
        icon:"feather-users"
    },

    {
        id: 2,
        title: "Active Products",
        total_number: totalProducts.toString(),
        completed_number: totalActiveProducts.toString(),
        progress: avgProducts+"%",
        icon:"feather-package"
    },
    {
        id: 3,
        title: "Active Categories",
        total_number: totalCategories.toString(),
        completed_number: totalActiveCategories.toString(),
        progress: avgCategories+"%",
        //progress_info: "16 Completed",
        //icon:"feather-check-circle",
        icon:"feather-briefcase"
    },
    {
        id: 4,
        title: "active Subcategories",
        total_number: totalSubCategories.toString(),
        completed_number: totalActiveSubCategories.toString(),
        progress: avgSubCategories+"%",
        icon:"feather-grid"
    },
]
    return ( 
        <>
            {
                crmStatisticsData.map(({ id, completed_number, progress, progress_info, title, total_number, icon }) => (
                    <div key={id} className="col-xxl-3 col-md-6">
                        <div className="card stretch stretch-full short-info-card">
                            <div className="card-body">
                                <div className="d-flex align-items-start justify-content-between mb-4">
                                    <div className="d-flex gap-4 align-items-center">
                                        <div className="avatar-text avatar-lg bg-gray-200 icon">
                                            {React.cloneElement(getIcon(icon), { size: "16" })}
                                        </div>
                                        <div>
                                            <div className="fs-4 fw-bold text-dark">
                                                <span className="counter">{completed_number ? completed_number + "/" : ""}</span>
                                                <span className="counter">{total_number}</span>
                                            </div>
                                            <h3 className="fs-13 fw-semibold text-truncate-1-line">{title}</h3>
                                        </div>
                                    </div>
                                    {/* <Link to="#" className="lh-1">
                                        <FiMoreVertical className='fs-16' />
                                    </Link> */}
                                </div>
                                <div className="pt-4">
                                    <div className="d-flex align-items-center justify-content-between">
                                        <div className="fs-12 fw-medium text-muted text-truncate-1-line">{title}</div>
                                        <div className="w-100 text-end">
                                            {/* <span className="fs-12 text-dark">{progress_info}</span>{" "} */}
                                            <span className="fs-11 text-muted">({progress})</span>
                                        </div>
                                    </div>
                                    <div className="progress mt-2 ht-3">
                                        <div className={`progress-bar progress-${id}`} role="progressbar" style={{ width: progress }}></div>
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

export default SiteOverviewStatistics

