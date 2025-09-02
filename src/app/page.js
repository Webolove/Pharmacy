'use client'
import Navbar from '@/components/navigation/Navbar'
import { FaQuoteLeft } from "react-icons/fa";

export default function Home() {
  return (
    <section className='flex flex-col items-center justify-center max-w-[1300px] mx-auto bg-white text-black relative'>
      <Navbar active={"Home"}/>
      <div className='w-full min-h-screen flex flex-col items-center gap-5 px-8 py-5'>
        <p className='text-sm px-12 py-2 text-stone-700 text-justify'>
          <span><FaQuoteLeft fontSize={22} className='inline mr-2 text-amber-500 mb-4' /></span>
          At Shri Ram Health Care, we don&apos;t deal in chance. We deal in precision. Medicine isn&apos;t just mixed here—it&apos;s crafted. Every formula, every dose, designed for a reason. One for the eyes, one for the ears, one for the pain that creeps through bones. No guesswork. No half measures.
          <br /><br />
          People come to us because they want results. Not promises. Not pretty words. Results. And we give it to them the way we give everything else—measured, tested, and made to last.
          <br /><br />
          We know health isn&apos;t a luxury—it&apos;s survival. And survival requires more than hope. It requires action. The kind of action that leaves no room for error. That&apos;s why we don&apos;t follow the crowd. We set the standard. Quietly. Efficiently. Relentlessly.
          <br /><br />
          So when you walk through our doors, you&apos;re not just buying medicine. You&apos;re buying certainty. You&apos;re buying the knowledge that someone has taken the time to get it right. Because around here, we don&apos;t play with lives. We protect them.
          <br /><br />
          Shri Ram Health Care. We cook different medicine. For different purposes. And we do it like everything else we do—properly.</p>


        <h2 className='text-2xl tracking-wide font-semibold mt-4 text-stone-800 text-center'>Meet the founders</h2>
      </div>
    </section>
  )
}
