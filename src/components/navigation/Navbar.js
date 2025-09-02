import Link from 'next/link';
import React from 'react'
import { FaRegMoon } from "react-icons/fa";

export default function Navbar({ active }) {
    return (
        <section className='h-16 flex w-full justify-between items-center px-8 text-sm bg-stone-100'>
            <div className="">
                Logo
            </div>

            <div className='flex gap-8'>
                <Link href={'/'} className={active === "Home" ? "font-semibold border-b-2 border-stone-500" : "font-normal"} >
                    Home
                </Link>
                <Link href={'/Search'} className={active === "Search" ? "font-semibold border-b-2 border-stone-500" : "font-normal"}>Search</Link>
                <Link href={'/Contact'} className={active === "Contact" ? "font-semibold border-b-2 border-stone-500" : "font-normal"}>Contact</Link>
            </div>

            <div>
                {/* Kabhi mann kia toh theme de dunga */}
            </div>
        </section>
    )
}
