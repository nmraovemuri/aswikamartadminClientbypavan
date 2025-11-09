import React from 'react'
import PageHeader from '@/components/shared/pageHeader/PageHeader'
import CustomersViewHeader from '@/components/customersView/CustomersViewHeader'
import CustomersContent from '@/components/customersView/CustomersContent'

const CustomersView = () => {
    return (
        <>
           
            <div className='main-content'>
                <div className='row'>
                    <CustomersContent/>
                </div>
            </div>
        </>
    )
}

export default CustomersView