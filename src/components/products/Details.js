import React from 'react'
import { IoClose } from "react-icons/io5";

export default function Details({selectedItem, setDetailOpen}) {
    return (
        <>
            <div className='cursor-pointer border border-2 border-stone-700 rounded w-fit' onClick={() => setDetailOpen(false)}>
                <IoClose fontSize={25} />
            </div>
            {selectedItem != null ? (
                <>
                    <div className='w-full h-[200px] border border-2 border-stone-300 rounded-lg'>

                    </div>
                    <h2 className='text-2xl font-semibold mb-4'>{selectedItem.name}</h2>
                    <p className='text-sm text-stone-600 mb-1'>Dosage Form: {selectedItem.dosage_form}</p>
                    <p className='text-sm text-stone-600 mb-1'>Category: {selectedItem.category}</p>
                    <p className='text-sm text-stone-600 mb-1'>Price: ${selectedItem.price.toFixed(2)}</p>
                    <p className='text-sm text-stone-600 mb-1'>Description: Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                    <p className='text-sm text-stone-600 mb-1'>Composition: Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                </>
            ) : (
                <p className='text-stone-600'>Click on a product to see details</p>
            )}
        </>
    )
}
