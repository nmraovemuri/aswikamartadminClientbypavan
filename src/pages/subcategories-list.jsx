import React from 'react'
import PageHeader from '@/components/shared/pageHeader/PageHeader'
import Footer from '@/components/shared/Footer'
import SubCategoriesHeader from '@/components/subcategories/SubCategoriesHeader'
import SubCategoriesTable from '@/components/subcategories/SubCategoriesTable'

const SubCategoriesList = () => {
    return (
        <>
            <PageHeader>
                <SubCategoriesHeader/>
            </PageHeader>
            <div className='main-content'>
                <div className='row'>
                    <SubCategoriesTable/>
                </div>
            </div>
            <Footer />
        </>
    )
}

export default SubCategoriesList