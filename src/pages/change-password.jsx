import React from 'react'
import LeadsOverviewChart from '@/components/widgetsCharts/LeadsOverviewChart'
import LatestLeads from '@/components/widgetsTables/LatestLeads'
import Schedule from '@/components/widgetsList/Schedule'
import Project from '@/components/widgetsList/Project'
import TeamProgress from '@/components/widgetsList/Progress'
import PaymentRecordChart from '@/components/widgetsCharts/PaymentRecordChart'
import SiteOverviewStatistics from '@/components/widgetsStatistics/SiteOverviewStatistics'
import TasksOverviewChart from '@/components/widgetsCharts/TasksOverviewChart'
import SalesMiscellaneous from '@/components/widgetsMiscellaneous/SalesMiscellaneous'
import PageHeaderDate from '@/components/shared/pageHeader/PageHeaderDate'
import PageHeader from '@/components/shared/pageHeader/PageHeader'
import Footer from '@/components/shared/Footer'
import { projectsDataTwo } from '@/utils/fackData/projectsDataTwo'
import { useDispatch, useSelector } from 'react-redux'
import { useLazyGetUserTokenDetailsQuery } from 'src/services/userApi'
import UpdatePassword from '@/components/changepassword/UpdatePassword'

const ChangePasword = () => {   
    return ( 
        <>
            <PageHeader >
                {/* <PageHeaderDate /> */}
            </PageHeader>
            <div className='main-content'>
                <div className='row'>
                   <UpdatePassword/>
                </div>
            </div>
            <Footer />
        </>
    )
}

export default ChangePasword