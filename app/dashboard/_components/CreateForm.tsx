'use client'
import React, { useState } from 'react'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { AiModel } from '@/AiModel'
import { useUser } from '@clerk/nextjs'
import { saveData } from '@/actions/createForm'
import { useRouter } from 'next/navigation'


const CreateForm = () => {
    const [isOpen, setIsOpen] = useState(false)
    const [userInput, setUserInput] = useState('')
    const [loading, setLoading] = useState(false)
    const user = useUser()
    const PROMPT = "On the basis of the description, please give the form in JSON format with form title, form subheading, with form having form field, form name, placeholder name, and form label, field type, field required in JSON format."
    const router = useRouter(); // Initialize the router


const onCreateClick = async () => {
    setLoading(true);

    try {
        const result = await AiModel.sendMessage("description: " + userInput + PROMPT);

        if (result.response.candidates && result.response.candidates.length > 0) {
            const formContent = result.response.candidates[0].content;
            const jsonForm = formContent?.parts[0]?.text || ''; // Ensure it's a string
            const savedForm = await saveData(jsonForm, user?.user?.primaryEmailAddress?.emailAddress || 'Unknown');

            console.log('Saved form:', savedForm);

            // Assuming savedForm contains the form ID in a property called `id`
            const formId = savedForm?.id;

            if (formId) {
                // Push the dynamic route with the form ID
                router.push(`/edit-form/${formId}`);
            } else {
                console.warn('Form ID not found in the saved form');
            }
        } else {
            console.warn('No candidates found in the AI response');
        }

        setIsOpen(false);
    } catch (error) {
        console.error('Error creating form:', error);
    } finally {
        setLoading(false);
    }
}


    return (
        <div>
            <Button variant={'default'} onClick={() => setIsOpen(true)}>Create Form</Button>
            <Dialog open={isOpen} onOpenChange={() => setIsOpen(false)}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Create new Form</DialogTitle>
                        <DialogDescription>
                            <Textarea
                                placeholder='Enter the prompt to create form'
                                onChange={(e) => { setUserInput(e.target.value) }}
                            />
                            <div className='flex justify-between items-center gap-2 p-2'>
                                <Button
                                    variant={'default'}
                                    onClick={onCreateClick}
                                    disabled={loading}
                                >
                                    {loading ? 'Creating...' : 'Create Form'}
                                </Button>
                                <Button
                                    variant={'destructive'}
                                    onClick={() => { setIsOpen(false) }}
                                >
                                    Cancel
                                </Button>
                            </div>
                        </DialogDescription>
                    </DialogHeader>
                </DialogContent>
            </Dialog>
        </div>
    )
}

export default CreateForm
