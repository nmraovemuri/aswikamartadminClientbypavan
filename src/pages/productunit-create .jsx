import React from 'react'
import PageHeader from '@/components/shared/pageHeader/PageHeader'
import ProductsUnitCreateHeader from '@/components/productsUnitsCreate/ProductsUnitCreateHeader'
import ProductUnitCreateContent from '@/components/productsUnitsCreate/ProductUnitCreateContent'

const ProductUnitCreate = () => {
    return (
        <>
            <PageHeader>
                <ProductsUnitCreateHeader/>
            </PageHeader>
            <div className='main-content'>
                <div className='row'>
                    <ProductUnitCreateContent/>
                </div>
            </div>
        </>
    )
}

export default ProductUnitCreate