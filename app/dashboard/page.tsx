import React from 'react'
import CreateForm from './_components/CreateForm'
import AllForms from './_components/AllForms'
export default function Dashboard() {
  
  return (
    <div className='p-10'>
         <div className='font-bold text-3xl flex items-center justify-between'>
          <h2>Dashboard</h2>
          <CreateForm />

         </div>

          <div className='mt-10'>
            <AllForms/>
          </div>        
         
    </div>
  )
}
