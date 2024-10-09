import React from 'react'
import CreateForm from './_components/CreateForm'


export default function Dashboard() {
  return (
    <div className='p-10'>
         <div className='font-bold text-3xl flex items-center justify-between'>
          <h2>Dashboard</h2>
          <CreateForm />
         </div>
        
         
    </div>
  )
}
