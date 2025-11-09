import React from 'react'
import PageHeader from '@/components/shared/pageHeader/PageHeader'
import Footer from '@/components/shared/Footer'
import ClosedOrdersHeader from '@/components/closedorders/ClosedOrdersHeader'
import ClosedOrdersTable from '@/components/closedorders/ClosedOrdersTable'

const ClosedOrdersList = () => {
    return (
        <>
            <PageHeader>
                <ClosedOrdersHeader/>
            </PageHeader>
            <div className='main-content'>
                <div className='row'>
                    <ClosedOrdersTable/>
                </div>
            </div>
            <Footer />
        </>
    )
}

export default ClosedOrdersList