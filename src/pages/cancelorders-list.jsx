import React from 'react'
import PageHeader from '@/components/shared/pageHeader/PageHeader'
import Footer from '@/components/shared/Footer'
import CancelOrdersHeader from '@/components/cancelorders/CancelOrdersHeader'
import CancelOrdersTable from '@/components/cancelorders/CancelOrdersTable'

const CancelOrdersList = () => {
    return (
        <>
            <PageHeader>
                <CancelOrdersHeader/>
            </PageHeader>
            <div className='main-content'>
                <div className='row'>
                    <CancelOrdersTable/>
                </div>
            </div>
            <Footer />
        </>
    )
}

export default CancelOrdersList