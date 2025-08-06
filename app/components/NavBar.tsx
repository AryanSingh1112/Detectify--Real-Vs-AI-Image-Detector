"use client"

import { UserButton } from '@clerk/nextjs'
import Link from 'next/link'
import React from 'react'

const NavBar = () => {
  return (
    
    <nav className='navbar'>

        <Link href="/">
        <p className="text-2xl font-bold text-gradient">DETECTIFY</p>
        </Link>
       
        <div className="flex items-center gap-4">
        <Link href="/upload" className='primary-button w-fit'>
           Upload Image
        </Link>
        
        <UserButton />
        </div>

      
    </nav>
  )
}

export default NavBar