import React from 'react'
import PageHeader from '@/components/shared/pageHeader/PageHeader'
import ProductsViewHeader from '@/components/productsView/ProductsViewHeader'
import ProductsContent from '@/components/productsView/ProductsContent'

const ProductsView = () => {
    return (
        <>
            <PageHeader>
                <ProductsViewHeader/>
            </PageHeader>
            <div className='main-content'>
                <div className='row'>
                    <ProductsContent/>
                </div>
            </div>
        </>
    )
}

export default ProductsView