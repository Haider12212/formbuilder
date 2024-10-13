import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import React, { useState, useMemo } from 'react';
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

interface Field {
    label: string;
    type: string;
    name: string;
    placeholder: string;
    options?: string[];
}

interface FormfieldsProps {
    jsonform: string;
    onfieldUpdate: (value: Field, index: number) => void;
    deleteField: (index: number) => void;
}

const Formfields = ({ jsonform, onfieldUpdate, deleteField }: FormfieldsProps) => {
    // Parse the form data from JSON
    const formData = JSON.parse(jsonform);

    // Memoize the form fields to avoid unnecessary recalculations
    const formFields: Field[] = useMemo(() => formData?.fields || [], [jsonform]);

    // Initialize form values based on field names
    const [formValues, setFormValues] = useState<{ [key: string]: unknown }>({});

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

            {/* Map over formFields with defined Field type */}
            {formFields.map((field: Field, index: number) => (
                <div key={index} className='mb-4'>
                    <div className='flex items-center justify-between'>
                        <Label className='block text-gray-700 text-sm font-bold mb-2'>{field.label}</Label>
                        {/* Edit Button */}
                        <Fieldedit defaultValue={field} onUpdate={(value) => onfieldUpdate(value, index)} deleteField={()=>deleteField(index)}/>
                    </div>
                    <div className="flex items-center gap-2">
                        {/* Handle all text-based input types */}
                        {['text', 'email', 'tel', 'date', 'password', 'number', 'year'].includes(field.type) ? (
                            <Input
                                type={field.type}
                                name={field.name}
                                placeholder={field.placeholder}
                                value={formValues[field.name] as string | number | readonly string[] | undefined || ''}
                                onChange={handleChange}
                                className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline'
                            />
                        ) : field.type === 'select' && field.options ? (
                            <Select onValueChange={(value) => setFormValues({ ...formValues, [field.name]: value })}>
                                <SelectTrigger className="w-full">
                                    <SelectValue placeholder={String(formValues[field.name] || field.placeholder)} />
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
                                value={formValues[field.name] as string | number | readonly string[] | undefined || ''}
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
                                            onCheckedChange={(checked) => {
                                                const currentValues = (formValues[field.name] as string[]) || [];
                                                const updatedValues = checked
                                                    ? [...currentValues, option]
                                                    : currentValues.filter((val: string) => val !== option);

                                                setFormValues({
                                                    ...formValues,
                                                    [field.name]: updatedValues,
                                                });
                                            }}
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
