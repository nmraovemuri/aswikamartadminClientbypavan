import React from 'react'
import PageHeader from '@/components/shared/pageHeader/PageHeader'
import Footer from '@/components/shared/Footer'
import ProcessingOrdersContent from '@/components/processingorders/ProcessingOrdersContent'
import ProcessingOrdersHeader from '@/components/processingorders/ProcessingOrdersHeader'

const ProcessingOrdersView = () => {
    return (
        <>
            <PageHeader>
                <ProcessingOrdersHeader/>
            </PageHeader>
            <div className='main-content'>
                <div className='row'>
                    <ProcessingOrdersContent/>
                </div>
            </div>
            <Footer />
        </>
    )
}

export default ProcessingOrdersView