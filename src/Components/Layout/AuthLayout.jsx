
import React from 'react'
import Img from "../../assets/group-people-working-new-project-together.jpg"
import { Outlet } from 'react-router-dom'
export default function AuthLayout() {
  return (

   <>
<main>
     <div className="grid grid-cols-3 h-screen">
        <div className="col-span-1 hidden xl:block ">
            <div className="w-full h-full bg-blue-400  bg-blend-multiply bg-cover bg-center" style={{ backgroundImage: `url(${Img})` }}></div>
        </div>

          <div className="col-span-3 xl:col-span-2 p-10 flex justify-center items-center">
             <Outlet />
        </div>
    </div>
</main>


   </>

  )
}


