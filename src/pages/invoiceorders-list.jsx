import React from 'react'
import PageHeader from '@/components/shared/pageHeader/PageHeader'
import Footer from '@/components/shared/Footer'
import InvoiceOrdersHeader from '@/components/invoiceorders/InvoiceOrdersHeader'
import InvoiceOrdersTable from '@/components/invoiceorders/InvoiceOrdersTable'

const InvoiceOrdersList = () => {
    return (
        <>
            <PageHeader>
                <InvoiceOrdersHeader/>
            </PageHeader>
            <div className='main-content'>
                <div className='row'>
                    <InvoiceOrdersTable/>
                </div>
            </div>
            <Footer />
        </>
    )
}

export default InvoiceOrdersList