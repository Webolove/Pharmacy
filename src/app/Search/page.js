'use client'
import Filterbox from '@/components/filter/Filterbox';
import Navbar from '@/components/navigation/Navbar'
import Product from '@/components/products/Product';
import { useEffect, useState } from 'react';
import { CiFilter } from "react-icons/ci";

export default function page() {
    const [filterOpen, setFilterOpen] = useState(false);
    const [appliedFilters, setAppliedFilters] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [detailOpen, setDetailOpen] = useState(false);

    const [products, setProducts] = useState([
        { "name": "Paracet 500", "dosage_form": "Tablet", "category": "Respiratory", "price": 17.43 },
        { "name": "AmoxyHeal", "dosage_form": "Tablet", "category": "Diabetes", "price": 130.45 },
        { "name": "CetraMax", "dosage_form": "Injection", "category": "Neurology", "price": 119.23 },
        { "name": "PainOff", "dosage_form": "Injection", "category": "Respiratory", "price": 122.19 },
        { "name": "CardioSafe", "dosage_form": "Syrup", "category": "Dermatology", "price": 146.85 },
        { "name": "GlucoFix", "dosage_form": "Tablet", "category": "Respiratory", "price": 128.34 },
        { "name": "RespiraClear", "dosage_form": "Ointment", "category": "Neurology", "price": 53.86 },
        { "name": "NeuroPlus", "dosage_form": "Tablet", "category": "Antibiotic", "price": 15.13 },
        { "name": "AntiFluX", "dosage_form": "Syrup", "category": "Diabetes", "price": 141.28 },
        { "name": "Dermacure", "dosage_form": "Injection", "category": "Pain Relief", "price": 144.3 }
    ]
    );

    const handleChange = (e) => {
        setSearchQuery(e.target.value.toLowerCase());
    }
    
    return (
        <section className='flex flex-col items-center justify-center max-w-[1300px] mx-auto bg-white text-black relative'>
            <Navbar active={"Search"}/>
            <div className='w-full min-h-screen flex flex-col items-center gap-5'>
                <h2 className='text-2xl tracking-wide font-semibold mt-4 text-stone-800'>The Medicines We Cook</h2>
                <div className='flex justify-between items-center w-full px-8 py-4 gap-8'>
                    <div className='flex items-center w-4/5 gap-4'>
                        <label htmlFor="search" className='font-semibold cursor-pointer'>Search:</label>
                        <input type="text" name='search' id='search' placeholder='What are you looking for (⊙_◎)...' className='w-4/5 px-3 py-2 rounded-md bg-transparent border border-2 outline-none focus:border-yellow-300 transition-all duration-200'
                            onChange={handleChange} />
                    </div>
                    <div className='bg-stone-200 rounded-lg flex items-center justify-center px-4 py-2 w-fit text-stone-800 gap-2 cursor-pointer' onClick={() => {setFilterOpen(!filterOpen); setDetailOpen(false);}}>
                        <span><CiFilter fontSize={25} /></span>
                        <span className='font-semibold'>Filter</span>
                    </div>
                </div>
                <div className='flex flex-col items-start w-full gap-2 px-8'>
                    <div className='text-sm'>
                        {appliedFilters.length > 0 ? <>
                            Applied Filters: {appliedFilters.map((filter, index) => (
                                <span key={index} className='bg-sky-300 text-stone-100 font-semibold px-2 py-1 rounded-xl mr-2'>{filter}</span>
                            ))}
                        </> : "No Filters Applied"}
                    </div>
                    <div className='w-full border border-2 border-sky-500 rounded'></div>
                </div>
                <div className='relative w-full h-screen overflow-hidden'>
                    <Product products={products} searchQuery={searchQuery} appliedFilters={appliedFilters} detailOpen={detailOpen} setDetailOpen={setDetailOpen} />
                </div>
            </div>
            {filterOpen && <Filterbox setFilterOpen={setFilterOpen} filterOpen={filterOpen} appliedFilters={appliedFilters} setAppliedFilters={setAppliedFilters} />}
        </section>
    )
}
