import React from 'react'
import { Input } from "@/components/ui/input"

function Header() {
  return (
    <div className="bg-black w-full h-20 grid place-items-center">
      <div className="grid grid-flow-col items-center gap-6 h-[48px]" >
        <img
          src="https://www.g2a.com/static/assets/images/logo_g2a_white.svg"
          width={105}
          height={30}
        />

        <Input className="w-[534px] " />
          <div className='bg-neutral-800 w-[48px] h-[48px] grid place-items-center'>
            <img className='' src="/icons/user.svg" alt="user" />
          </div>
      </div>
    </div>
  )
}

export default Header
