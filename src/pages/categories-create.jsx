import React from 'react'
import PageHeader from '@/components/shared/pageHeader/PageHeader'
import CategoriesCreateHeader from '@/components/categoriesCreate/CategoriesCreateHeader'
import CategoryCreateContent from '@/components/categoriesCreate/CategoryCreateContent'

const CategoriesCreate = () => {
    return (
        <>
            <PageHeader>
                <CategoriesCreateHeader/>
            </PageHeader>
            <div className='main-content'>
                <div className='row'>
                    <CategoryCreateContent/>
                </div>
            </div>
        </>
    )
}

export default CategoriesCreate