import React from 'react'
import PageHeader from '@/components/shared/pageHeader/PageHeader'
import Footer from '@/components/shared/Footer'
import ClosedOrdersHeader from '@/components/closedorders/ClosedOrdersHeader'
import ClosedOrdersContent from '@/components/closedorders/ClosedOrdersContent'

const ClosedOrdersView = () => {
    return (
        <>
            <PageHeader>
                <ClosedOrdersHeader/>
            </PageHeader>
            <div className='main-content'>
                <div className='row'>
                    <ClosedOrdersContent/>
                </div>
            </div>
            <Footer />
        </>
    )
}

export default ClosedOrdersView