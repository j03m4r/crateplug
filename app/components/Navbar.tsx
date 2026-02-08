import React from 'react'
import Image from 'next/image'

export default function Navbar() {
  return (
    <div className='absolute top-0 w-full flex justify-center items-center'>
        <Image src="/images/crateplug_logo.png" alt="Crateplug Logo" width={800} height={40} />
    </div>
  )
}
