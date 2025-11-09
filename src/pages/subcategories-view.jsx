import React from 'react'
import PageHeader from '@/components/shared/pageHeader/PageHeader'
import SubCategoriesViewHeader from '@/components/subcategoriesView/SubCategoiesViewHeader'
import SubCategoriesContent from '@/components/subcategoriesView/SubCategoriesContent'

const SubCategoriesView = () => {
    return (
        <>
            <PageHeader>
                <SubCategoriesViewHeader/>
            </PageHeader>
            <div className='main-content'>
                <div className='row'>
                    <SubCategoriesContent/>
                </div>
            </div>
        </>
    )
}

export default SubCategoriesView