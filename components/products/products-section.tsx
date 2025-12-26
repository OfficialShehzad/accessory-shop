import { productData } from '@/lib/product-dummy-data'
import React from 'react'
import { ProductCardTwo } from '../product-card-02'
import { redirect } from 'next/navigation'

const ProductsSection = () => {
  return (
      <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-3 p-0 overflow-y-scroll'>
          {productData.map((product, index) => (
              <div key={`${product.name}-${index}`}>
                  <ProductCardTwo productData={product} />
              </div>
          ))}
      </div>
  )
}

export default ProductsSection