'use client'
import {  Edit, Trash } from 'lucide-react'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Input } from '@/components/ui/input'
import { useState } from 'react'

interface Field {

  label: string;

  type: string;

  name: string;

  placeholder: string;

  options?: string[];

}

interface FieldeditProps {

  defaultValue: Field;

  fieldLabel: string;

}


const Fieldedit = ({ defaultValue, fieldLabel }: FieldeditProps) => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const[label, setLabel] = useState('')
  console.log("Default value is",defaultValue)
  return (
    <div className='flex gap-2'>
      <Popover>
  <PopoverTrigger><Edit className='w-5 h-5'/></PopoverTrigger>
  <PopoverContent>
    <h2>Edit Fields</h2>
    <label className='block text-gray-700 text-sm font-bold mb-2'>Label Name</label>
    <Input type='text' value={fieldLabel} onChange={(e) => setLabel(e.target.value)} />
  </PopoverContent>
</Popover>

      <Trash className='w-5 h-5 text-red-500' />
    </div>
  )
}

export default Fieldedit