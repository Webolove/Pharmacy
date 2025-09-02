import React, { useState } from 'react'

export default function Filterbox({ setFilterOpen, filterOpen, appliedFilters, setAppliedFilters }) {
    const availableFilters = [
        "Respiratory", "Diabetes", "Neurology", "Pain Relief", "Antibiotic", "Dermatology"
    ];

    const [searchFilter, setSearchFilter] = useState("");
    return (
        <>
            <div className='w-full h-full absolute bg-stone-800 opacity-40' onClick={() => setFilterOpen(!filterOpen)}></div>
            <div className='max-w-[400px] w-4/5 h-[300px] min-h-fit bg-white text-black rounded-lg shadow-lg absolute z-50 flex flex-col px-4 py-6 gap-4'>
                <div>
                    <input type="text" name='filtersearch' id='filtersearch' placeholder='Search Filters...' className='w-full px-3 py-1 rounded-md bg-transparent border border-2 outline-none focus:border-yellow-300 transition-all duration-200' onChange={(e) => setSearchFilter(e.target.value.toLowerCase())} />
                </div>
                <div className='flex gap-3 flex-wrap text-sm'>
                    {availableFilters.map((filter, index) => filter.toLowerCase().startsWith(searchFilter) && (
                        <div key={index} className={`flex items-center gap-2 px-3 py-1 rounded-xl ${appliedFilters.includes(filter) ? "bg-sky-300 text-stone-100 font-semibold" : "bg-stone-300"} cursor-pointer hover:bg-sky-200 transition-all duration-200`} onClick={() => {
                            if (!appliedFilters.includes(filter)) {
                                setAppliedFilters([...appliedFilters, filter]);
                            } else {
                                setAppliedFilters(appliedFilters.filter(f => f !== filter));
                            }
                        }}>
                            {filter}
                        </div>
                    ))}
                </div>
                <div className='flex justify-between w-full text-[14px]'>
                    <button className='px-3 py-1 rounded-md border border-2 border-sky-400 tracking-wide cursor-pointer hover:bg-sky-400 hover:text-white transition-all duration-300' onClick={() => { setAppliedFilters([]) }}>Clear Filters</button>
                    <button className='px-3 py-1 rounded-md border border-2 border-sky-400 tracking-wide cursor-pointer hover:bg-sky-400 hover:text-white transition-all duration-300' onClick={() => setFilterOpen(!filterOpen)}>Apply Filters</button>
                </div>
            </div>
        </>
    )
}
