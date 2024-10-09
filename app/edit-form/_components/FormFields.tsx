import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import React, { useState } from 'react';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import Fieldedit from './Fieldedit';

// Step 1: Define Field Interface
interface Field {
    label: string;
    type: string;
    name: string;
    placeholder: string;
    options?: string[];
}

interface FormfieldsProps {
    jsonform: string; // JSON string for form data
}

const Formfields = ({ jsonform }: FormfieldsProps) => {
    // Parse the form data from JSON
    const formData = JSON.parse(jsonform);

    // Step 2: Define form values and types for fields
    const [formValues, setFormValues] = useState<{ [key: string]: string }>({});
    const [formFields] = useState<Field[]>(formData?.fields || []);

    // Handle input change
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormValues({
            ...formValues,
            [name]: value,
        });
    };

    return (
        <div className='border p-5 md:w-[600px] rounded-lg'>
            <h2 className='font-bold text-center text-2xl'>{formData?.title}</h2>
            <h2 className='font-sm text-gray-400 text-center'>{formData?.subheading}</h2>

            {/* Step 3: Map over formFields with defined Field type */}
            {formFields.map((field: Field, index: number) => (
                <div key={index} className='mb-4'>
                    <div className='flex items-center justify-between'>
                        <Label className='block text-gray-700 text-sm font-bold mb-2'>{field.label}</Label>
                        {/* Edit Button */}
                        <Fieldedit defaultValue={field} fieldLabel={field.label} />
                    </div>
                    <div className="flex items-center gap-2">
                        {/* Handle all text-based input types (including password, number, etc.) */}
                        {['text', 'email', 'tel', 'date', 'password', 'number', 'year'].includes(field.type) ? (
                            <Input
                                type={field.type}
                                name={field.name}
                                placeholder={field.placeholder}
                                value={formValues[field.name] || ''}
                                onChange={handleChange}
                                className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline'
                            />
                        ) : field.type === 'select' && field.options ? (
                            <Select onValueChange={(value) => setFormValues({ ...formValues, [field.name]: value })}>
                                <SelectTrigger className="w-full">
                                    <SelectValue placeholder={field.placeholder} />
                                </SelectTrigger>
                                <SelectContent>
                                    {field.options.map((item, index) => (
                                        <SelectItem key={index} value={item}>
                                            {item}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        ) : field.type === 'textarea' ? (
                            <Textarea
                                name={field.name}
                                placeholder={field.placeholder}
                                value={formValues[field.name] || ''}
                                onChange={handleChange}
                                className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline'
                            />
                        ) : field.type === 'radio' && field.options ? (
                            <RadioGroup
                                onValueChange={(value) => setFormValues({ ...formValues, [field.name]: value })}
                                className="flex gap-2"
                            >
                                {field.options.map((option, index) => (
                                    <div key={index} className='flex items-center space-x-2'>
                                        <RadioGroupItem value={option} id={`${field.name}-${option}`} />
                                        <Label htmlFor={`${field.name}-${option}`}>{option}</Label>
                                    </div>
                                ))}
                            </RadioGroup>
                        ) : field.type === 'checkbox' && field.options ? (
                            <div className='flex flex-wrap gap-2'>
                                {field.options.map((option, index) => (
                                    <label key={index} className='inline-flex items-center'>
                                        <Checkbox
                                            onCheckedChange={(checked) => setFormValues({
                                                ...formValues,
                                                [field.name]: checked ? option : '',
                                            })}
                                        />
                                        <span className='ml-2'>{option}</span>
                                    </label>
                                ))}
                            </div>
                        ) : null}
                    </div>
                </div>
            ))}

            <Button
                type="submit"
                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
            >
                Submit
            </Button>
        </div>
    );
};

export default Formfields;
