import React from 'react'
import Image from 'next/image'
import { label } from 'three/tsl'
import Link from 'next/link'
import {navlink} from '../constants'
export default function NavBar() {
  return (
    <header>
        <nav>
            <Image src='/logo.svg' width={20} height={20} alt='Apple logo'/>
            <ul>
               {navlink.map(({label}) =>(
                     <li key={label}>
                    <Link href={label}>{label}</Link>
                    </li>
                ))}
                
            </ul>

            <div className='flex-center gap-3'>
                <button>
                    <Image src='/search.svg' width={20} height={20} alt='search'/>
                </button>
                <button>
                    <Image src='/cart.svg' width={20} height={20}  alt='search'/>
                </button>
            </div>
        </nav>
    </header>
  )
}

