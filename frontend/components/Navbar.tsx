"use client"

import Link from "next/link"
import { useState } from "react"

const Navbar = () => {
  const [user, setUser] = useState(null);

  return (
    <header className="w-full px-5 py-2">
      <nav className="flex justify-between items-center">
        <Link href='/'>
          <h1 className="text-[3em] font-black">SCAFFOLD</h1>
        </Link>

        <div className="flex items-center gap-5">
          {user ? (
            <>
              <button>
                Signout
              </button>

              
            </>
          ) : (
            <>
              <Link href='/login'>
                <button>Login</button>
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  )
}

export default Navbar