import React from 'react'
import PageHeader from '@/components/shared/pageHeader/PageHeader'
import Footer from '@/components/shared/Footer'
import NewOrdersHeader from '@/components/neworders/NewOrdersHeader'
import NewOrdersTable from '@/components/neworders/NewOrdersTable'

const NewOrdersList = () => {
    return (
        <>
            <PageHeader>
                <NewOrdersHeader/>
            </PageHeader>
            <div className='main-content'>
                <div className='row'>
                    <NewOrdersTable/>
                </div>
            </div>
            <Footer />
        </>
    )
}

export default NewOrdersList