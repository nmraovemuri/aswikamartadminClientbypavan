import React from 'react'
import PageHeader from '@/components/shared/pageHeader/PageHeader'
import SubCategoriesCreateHeader from '@/components/subcategoriesCreate/SubCategoriesCreateHeader'
import SubCategoryCreateContent from '@/components/subcategoriesCreate/SubCategoryCreateContent'

const SubCategoriesCreate = () => {
    return (
        <>
            <PageHeader>
                <SubCategoriesCreateHeader/>
            </PageHeader>
            <div className='main-content'>
                <div className='row'>
                    <SubCategoryCreateContent/>
                </div>
            </div>
        </>
    )
}

export default SubCategoriesCreate