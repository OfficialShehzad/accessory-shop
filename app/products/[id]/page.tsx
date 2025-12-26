import Navigation from '@/components/custom/navigation'
import ProductDetails from '@/components/products/product-details'
import React from 'react'

const page = () => {
    return (
        <div className='overflow-y-scroll'>
            <Navigation />

            <ProductDetails />
        </div>
    )
}

export default page