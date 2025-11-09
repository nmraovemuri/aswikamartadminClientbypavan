import React from 'react'
import PageHeader from '@/components/shared/pageHeader/PageHeader'
import Footer from '@/components/shared/Footer'
import NewOrdersHeader from '@/components/neworders/NewOrdersHeader'
import NewOrdersContent from '@/components/neworders/NewOrdersContent'

const NewOrdersView = () => {
    return (
        <>
            <PageHeader>
                <NewOrdersHeader/>
            </PageHeader>
            <div className='main-content'>
                <div className='row'>
                    <NewOrdersContent/>
                </div>
            </div>
            <Footer />
        </>
    )
}

export default NewOrdersView