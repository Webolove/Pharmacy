'use client'
import Navbar from '@/components/navigation/Navbar'
import Update from '@/components/update/Update';
import React, { useState } from 'react'
import toast from 'react-hot-toast';
import { IoArrowBackOutline } from "react-icons/io5";

export default function page() {
    const [code, setCode] = useState("");
    const [verify, setVerify] = useState(true);
    const [fkThem, setFkThem] = useState(false);

    const handleSubmit = async (event) => {
        event.preventDefault();

        const response = await fetch('/api/verifyCode', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ code }),
        });

        const data = await response.json();
        if (response.ok) {
            toast.success(data.message);
            setVerify(true);
        } else {
            setFkThem(true);
        }
    }
    return (
        <section className='flex flex-col items-center justify-center max-w-[1300px] mx-auto bg-white text-black'>
            <Navbar />
            {!fkThem ? (
                !verify ? (<div className='w-full h-screen'>
                    <form className='flex flex-col items-center gap-5 px-8 py-5' onSubmit={(e) => handleSubmit(e)}>
                        <label htmlFor='code' className='text-2xl cursor-pointer'>Enter the code:</label>
                        <input type="text" name='code' id='code' placeholder='Admin access only' className='w-1/3 px-3 py-2 rounded-md bg-transparent border border-2 outline-none focus:border-yellow-300 transition-all duration-200' onChange={(e) => setCode(e.target.value)} />
                        <button className='px-3 py-1 rounded-md border border-2 border-sky-400 tracking-wide cursor-pointer hover:bg-sky-400 hover:text-white transition-all duration-300'>Enter</button>
                    </form>
                </div>) : <div className='w-full h-screen'>
                    <Update />
                </div>)

                : (<div className='w-full h-screen flex flex-col items-start px-8 py-5'>
                    <div className='flex items-center gap-4 px-8 py-5 text-stone-700'>
                        <span>
                            <IoArrowBackOutline fontSize={30} className='cursor-pointer' onClick={() => setFkThem(false)} />
                        </span>
                        <span className='border border-2 border-stone-700 rounded px-3 py-2'>Chala Jaa Bhosri k</span>
                    </div>
                    <div className='w-[450px] h-[300px] shadow-2xl border border-2 border-transparent rounded-lg mx-auto mt-20'>
                        <video src="/meme.mp4" className='w-full h-full overflow-hidden object-cover rounded-lg' autoPlay></video>
                    </div>
                </div>)}
        </section>
    )
}
