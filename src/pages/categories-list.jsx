import React from 'react'
import PageHeader from '@/components/shared/pageHeader/PageHeader'
import Footer from '@/components/shared/Footer'
import CategoriesHeader from '@/components/categories/CategoriesHeader'
import CategoriesTable from '@/components/categories/CategoriesTable'

const CategoriesList = () => {
    return (
        <>
            <PageHeader>
                <CategoriesHeader/>
            </PageHeader>
            <div className='main-content'>
                <div className='row'>
                    <CategoriesTable/>
                </div>
            </div>
            <Footer />
        </>
    )
}

export default CategoriesList