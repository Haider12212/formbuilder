'use client'
import React from 'react'
import Formui from '../_components/Formui'
import { DndProvider } from 'react-dnd'
import { HTML5Backend } from 'react-dnd-html5-backend'


const page = () => {
  return (
    <div>
      <DndProvider backend={HTML5Backend}>
        <Formui/>
      </DndProvider>
    </div>
  )
}

export default page