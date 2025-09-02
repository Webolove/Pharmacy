import React, { useState } from 'react'

export default function Item({ item, detailOpen, setDetailOpen, setSelectedItem }) {
  
  return (
    <>
      <div className='cursor-pointer border border-2 border-stone-300 rounded-lg p-4 w-60 hover:shadow-lg transition-shadow duration-200' onClick={() => {setDetailOpen(true); setSelectedItem(item);}}>
        <h3 className='font-semibold text-lg mb-2 text-stone-800'>{item.name}</h3>
        <p className='text-sm text-stone-600 mb-1'>Dosage Form: {item.dosage_form}</p>
        <p className='text-sm text-stone-600 mb-1'>Category: {item.category}</p>
        <p className='text-sm text-stone-600 mb-1'>Price: ${item.price.toFixed(2)}</p>
      </div>
    </>
  )
}
