import React from 'react'
import { GlassInput } from '../ui/glass-input'

const FilterSection = () => {
  return (
    <div className='w-full flex items-center h-min'>
        <GlassInput placeholder="Search" type="text" className='w-full h-min' />
    </div>
  )
}

export default FilterSection