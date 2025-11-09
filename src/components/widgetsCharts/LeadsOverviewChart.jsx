import React from 'react'
import { Link } from 'react-router-dom'
import ReactApexChart from 'react-apexcharts'
import CardHeader from '@/components/shared/CardHeader'
//import { leadsUserOverview } from '@/utils/fackData/userOverview'
import useCardTitleActions from '@/hooks/useCardTitleActions'
import { leadsOverviewChartOptions } from '@/utils/chartsLogic/leadsOverviewChartOptions'
import CardLoader from '@/components/shared/CardLoader'
import { useGetAllCustomersQuery } from 'src/services/customerApi'
import { useGetAllCancelordersQuery, useGetAllClosedordersQuery, useGetAllNewordersQuery, useGetAllProcessingordersQuery } from 'src/services/ordersApi'


const Card = ({ title, price, progress, bg_color }) => {
    return (
        <div className="col-lg-6">
            <div className="p-3 border border-dashed rounded">
                <div className="fs-12 text-muted mb-1">{title}</div>
                <h6 className="fw-bold text-dark">{price}</h6>
                <div className="progress mt-2 ht-3">
                    <div className={`progress-bar ${bg_color}`} role="progressbar" style={{ width: progress }}></div>
                </div>
            </div>
        </div>
    )
}
const LeadsOverviewChart = ({ chartHeight, isFooterShow }) => {
    const { refreshKey, isRemoved, isExpanded, handleRefresh, handleExpand, handleDelete } = useCardTitleActions();
    var {isLoading:newordersLoading,data:newordersData}=useGetAllNewordersQuery()
    var {isLoading:processingordersLoading,data:processingordersData}=useGetAllProcessingordersQuery()
    var {isLoading:closedordersLoading,data:closedorderDta}=useGetAllClosedordersQuery()
    var {isLoading:cancelordersLoading,data:cancelorderDta}=useGetAllCancelordersQuery()

    const totalneworders=newordersData?.ordersList?.length || 0;
    const totalprocessingorders=processingordersData?.ordersList?.length || 0;
    const totalclosedorders=closedorderDta?.ordersList?.length || 0;
    const totalcancelorders=cancelorderDta?.ordersList?.length || 0;
    const series = [totalneworders, totalprocessingorders, totalclosedorders, totalcancelorders];
    const totalorders=totalneworders+totalprocessingorders+totalclosedorders+totalcancelorders;

    const avgNeworders=totalneworders > 0 ? ((totalneworders / totalorders) * 100).toFixed(2) : "0.00";
    const avgProcessingorders=totalprocessingorders > 0 ? ((totalprocessingorders / totalorders) * 100).toFixed(2) : "0.00";
    const avgclosedorders=totalclosedorders > 0 ? ((totalclosedorders / totalorders) * 100).toFixed(2) : "0.00";
    const avgcancelorders=totalcancelorders > 0 ? ((totalcancelorders / totalorders) * 100).toFixed(2) : "0.00";
    //   const leadsUserOverview = [
    //      {
    //          id: 1,
    //          title: "New Orders",
    //          number: totalneworders
    //      },
    //      {
    //          id: 2,
    //          title: "Processing Orders",
    //          number: totalprocessingorders
    //      },
    //      {
    //          id: 3,
    //          title: "Closed Orders",
    //          number: totalclosedorders
    //      },
    //      {
    //          id: 4,
    //          title: "Cancelled Orders",
    //          number: totalcancelorders
    //      }
    //     ]

    if (isRemoved) {
        return null;
    }
    return (
        <div className="col-xxl-4">
            <div className={`card stretch stretch-full leads-overview ${isExpanded ? "card-expand" : ""} ${refreshKey ? "card-loading" : ""}`}>
                <CardHeader title={"Orders Overview"} refresh={handleRefresh} remove={handleDelete} expanded={handleExpand} />

                <div className="card-body custom-card-action">
                    <ReactApexChart
                        options={leadsOverviewChartOptions}
                        series={series}
                        type='pie'
                        height={chartHeight}
                    />
                    
                    <div className="row g-2 pt-2">
                        <div className="card-footer">
                        <div className="row g-4">
                            <Card bg_color={"bg-primary"} price={totalneworders} progress={avgNeworders+"%"} title={"New Orders"} />
                            <Card bg_color={"bg-success"} price={totalprocessingorders} progress={avgProcessingorders+"%"} title={"Processing"} />
                            <Card bg_color={"bg-danger"} price={totalcancelorders} progress={avgcancelorders+"%"} title={"Cancel Orders"} />
                            <Card bg_color={"bg-dark"} price={totalclosedorders} progress={avgclosedorders+"%"} title={"Closed Orders"} />
                        </div>
                    </div>
                     <CardLoader refreshKey={refreshKey} />
                        {/* {leadsUserOverview.map(({ id, number, title }) => {
                            return (
                                <div key={id} className="col-4">
                                    <Link href="#" className="p-2 hstack gap-2 rounded border border-dashed border-gray-5">
                                        <span className={`wd-7 ht-7 rounded-circle d-inline-block circle-${id}`}></span>
                                        <span>{title}<span className="fs-10 text-muted ms-1">({number})</span></span>
                                    </Link>
                                </div>
                            )
                        })} */}
                    </div>
                </div>
                {/* {isFooterShow && <Link to="#" className="card-footer fs-11 fw-bold text-uppercase text-center">Update: 50 Min Ago</Link>}
                <CardLoader refreshKey={refreshKey} /> */}
            </div>
        </div>
    )
}

export default LeadsOverviewChart
