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
    
    // Updated PROMPT for better consistency
    const PROMPT = `
    Based on the following description, generate a form in JSON format with the following structure:
    
    - "title": A string for the form title.
    - "subheading": A string for the form subheading.
    - "fields": An array of objects, where each object represents a form field and contains:
      - "label": The label for the form field.
      - "name": The name of the form field (used as an identifier).
      - "placeholder": A placeholder text for the form field.
      - "type": The type of the form field (e.g., "text", "email", "tel", "date", "select", "textarea").
      - "required": A boolean indicating if the field is required.
      - If the field type is "select", include an "options" array with the available options.
    
    Example:
    {
      "title": "Football Academy Registration",
      "subheading": "Join us and unleash your football potential!",
      "fields": [
        {
          "label": "First Name",
          "name": "firstName",
          "placeholder": "Enter your first name",
          "type": "text",
          "required": true
        },
        {
          "label": "Position",
          "name": "position",
          "placeholder": "Select your preferred position",
          "type": "select",
          "options": ["Goalkeeper", "Defender", "Midfielder", "Forward"],
          "required": true
        }
      ]
    }
    Please provide the generated form JSON in this format.`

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
