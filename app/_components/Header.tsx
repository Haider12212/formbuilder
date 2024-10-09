'use client'
import React from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { SignInButton, UserButton, useUser } from '@clerk/nextjs'
import Link from 'next/link'

const Header = () => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const {user, isSignedIn} = useUser()

  return (
    <header className='flex px-5 justify-between items-center'>
        <div className="logo flex justify-center items-center flex-row gap-2">
        <Image src = "/assets/logo.png" alt = "logo"  height={50} width={50}/>
        <h1 className='sm:font-extrabold font-mono sm:text-2xl text-wrap max-[362px]:hidden'>Form Builder</h1>
        </div>
        {isSignedIn ?
        <div className="flex gap-4 items-center">
          <Link href="/dashboard">
            <Button variant="outline" size="sm">Dashboard</Button>
          </Link>
        <UserButton />
        </div>:
        <div className="flex gap-4 items-center">
          <SignInButton>
          <Button>Get Started</Button>

          </SignInButton>
        </div>
        }

    </header>
)
}

export default Header