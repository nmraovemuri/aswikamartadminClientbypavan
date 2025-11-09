import React from 'react'
import PageHeader from '@/components/shared/pageHeader/PageHeader'
import CategoriesViewHeader from '@/components/categoriesView/CategoiesViewHeader'
import CategoriesContent from '@/components/categoriesView/CategoriesContent'

const CategoriesView = () => {
    return (
        <>
            <PageHeader>
                <CategoriesViewHeader/>
            </PageHeader>
            <div className='main-content'>
                <div className='row'>
                    <CategoriesContent/>
                </div>
            </div>
        </>
    )
}

export default CategoriesView