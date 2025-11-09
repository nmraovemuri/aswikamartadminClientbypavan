import React from 'react'
import PageHeader from '@/components/shared/pageHeader/PageHeader'
import CustomersChangePasswordHeader from '@/components/customersChangePassword/CustomersChangePasswordHeader'
import CustomerChangePasswordContent from '@/components/customersChangePassword/CustomerChangePasswordContent'

const CustomersChangePassword = () => {
    return (
        <>
            <PageHeader>
                <CustomersChangePasswordHeader />
            </PageHeader>
            <div className='main-content'>
                <div className='row'>
                    <CustomerChangePasswordContent />
                </div>
            </div>
        </>
    )
}

export default CustomersChangePassword