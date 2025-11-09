import React from 'react'
import PageHeader from '@/components/shared/pageHeader/PageHeader'
import Footer from '@/components/shared/Footer'
import CancelOrdersHeader from '@/components/cancelorders/CancelOrdersHeader'
import CancelOrdersContent from '@/components/cancelorders/ClancelOrdersContent'

const CancelOrdersView = () => {
    return (
        <>
            <PageHeader>
                <CancelOrdersHeader/>
            </PageHeader>
            <div className='main-content'>
                <div className='row'>
                    <CancelOrdersContent/>
                </div>
            </div>
            <Footer />
        </>
    )
}

export default CancelOrdersView