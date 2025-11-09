import React from 'react'
import PageHeader from '@/components/shared/pageHeader/PageHeader'
import Footer from '@/components/shared/Footer'
import ProductsHeader from '@/components/products/ProductsHeader'
import ProductsTable from '@/components/products/ProductsTable'

const ProductsList = () => {
    return (
        <>
            <PageHeader>
                <ProductsHeader/>
            </PageHeader>
            <div className='main-content'>
                <div className='row'>
                    <ProductsTable/>
                </div>
            </div>
            <Footer />
        </>
    )
}

export default ProductsList