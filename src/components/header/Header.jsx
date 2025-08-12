import React, { use } from 'react'
import { Button } from '../ui/button'
import { Link } from 'react-router-dom'
// import SignInPage from './auth/sign-in/index.jsx'
// import '../../auth/sign-in/index.jsx'
import { useUser,UserButton } from '@clerk/clerk-react'
import { User } from 'lucide-react';


function Header() {
  const {user,isSignedIn}=useUser();
  return (
    <div className="p-3 px-5 flex justify-between shadow-md ">
      <img src="/logo.svg" height={100} width={100} />
        {isSignedIn ?
          <div className="flex items-center gap-2">
            <Link to={'/Dashboard'}>
              <Button variant='outline'>Dashboard</Button>
            </Link>
            <UserButton />
          </div>:
          <Link to={'/auth/sign-in'}>
            <Button className="bg-purple-700 text-white hover:bg-purple-800">Get Started</Button>
          </Link>        
        }
    </div>
  )
}

export default Header