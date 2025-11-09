import React from 'react'
import PageHeader from '@/components/shared/pageHeader/PageHeader'
import Footer from '@/components/shared/Footer'
import ProcessingOrdersHeader from '@/components/processingorders/ProcessingOrdersHeader'
import ProcessingOrdersTable from '@/components/processingorders/ProcessingOrdersTable'

const ProcessingOrdersList = () => {
    return (
        <>
            <PageHeader>
                <ProcessingOrdersHeader/>
            </PageHeader>
            <div className='main-content'>
                <div className='row'>
                    <ProcessingOrdersTable/>
                </div>
            </div>
            <Footer />
        </>
    )
}

export default ProcessingOrdersList