import React from 'react'
import PageHeader from '@/components/shared/pageHeader/PageHeader'
import ProductsCreateHeader from '@/components/productsCreate/ProductsCreateHeader'
import ProductCreateContent from '@/components/productsCreate/ProductCreateContent'

const ProductsCreate = () => {
    return (
        <>
            <PageHeader>
                <ProductsCreateHeader/>
            </PageHeader>
            <div className='main-content'>
                <div className='row'>
                    <ProductCreateContent/>
                </div>
            </div>
        </>
    )
}

export default ProductsCreate