import { useState } from 'react';
import Item from './Item'
import Details from './Details';

export default function Product({ products, searchQuery, appliedFilters, detailOpen, setDetailOpen }) {
  const [selectedItem, setSelectedItem] = useState(null);
  return (
    <div className='flex flex-wrap gap-6 px-8 justify-start relative'>
      {products.map((product, index) => product.name.toLowerCase().startsWith(searchQuery) && (appliedFilters.length == 0 || appliedFilters.includes(product.category)) && (
        <div key={index}>
          <Item item={product} detailOpen={detailOpen} setDetailOpen={setDetailOpen} setSelectedItem={setSelectedItem} />
        </div>
      ))}
      {detailOpen && <div className='w-2/5 top-[-20px] right-0 h-screen bg-white text-black shadow-xl absolute z-50 flex flex-col px-8 py-6 gap-4'>
        <Details selectedItem={selectedItem} setDetailOpen={setDetailOpen} />
      </div>}
    </div>
  )
}
