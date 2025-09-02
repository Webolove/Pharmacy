import Navbar from '@/components/navigation/Navbar'

export default function Home() {
  return (
    <section className='flex flex-col items-center justify-center max-w-[1300px] mx-auto bg-white text-black'>
      <Navbar active={"Contact"} />
      <div className='w-full min-h-screen flex items-center justify-center'>
        Karwa dunga call
      </div>
    </section>
  )
}
