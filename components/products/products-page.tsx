import React from 'react'
import { GlassInput } from '../ui/glass-input'
import FilterSection from './filter-section'
import ProductsSection from './products-section'

const ProductsPage = () => {
  return (
    <div className='mx-auto w-[90vw] md:w-[80vw] h-[80vh] mt-8 flex flex-col gap-4'>
        <FilterSection />

        <ProductsSection />
    </div>
  )
}

export default ProductsPage