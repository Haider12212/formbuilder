'use client'
import React, { useEffect } from 'react';
import { getAllForms } from '@/actions/getAllForms';
import { useUser } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';

const AllForms = () => {
    const { isLoaded, user } = useUser(); // Check if user data is loaded
    const userId = user?.primaryEmailAddress?.emailAddress || 'Unknown'; // Extract userId from the user object
    const [forms, setForms] = React.useState<{ id: number; jsonform: string; createdBy: string; createdAt: string; }[]>([]);
    const [loading, setLoading] = React.useState<boolean>(true); // Loading state
    const router = useRouter(); // Initialize router
    const getForms = async () => {
        try {
            if (!userId) {
                throw new Error('User ID is required to fetch forms.');
            }
            const allForms = await getAllForms(userId); // Fetch forms using the userId
            
            setForms(allForms);
        } catch (error) {
            console.error('Error fetching forms:', error);
        } finally {
            setLoading(false); // Stop loading after data is fetched
        }
    };
    
    useEffect(() => {
        if (isLoaded && userId) { // Ensure user data is loaded before fetching forms
            getForms();
        }
    }, [isLoaded, userId]);

    const handleEdit = (id: number) => {
        // Handle edit logic here, e.g., navigate to the edit form page
        router.push(`/edit-form/${id}`); // Redirect to the edit form page with the form ID
    };

    const handleDelete = (id: number) => {
        // Handle delete logic here
    };

    return (
        <div>
            <h1 className='text-2xl font-bold'>All Forms</h1>
            {loading ? (
                <div className="flex justify-center items-center h-64">
                    <div className="loader border-t-4 border-blue-500 rounded-full w-12 h-12 animate-spin"></div>
                </div>
            ) : (
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
                    {forms.map((form) => {
                        const formJson = JSON.parse(form.jsonform); // Parse the JSON string to extract the title
                        return (
                            <div key={form.id} className='border p-4 rounded shadow-md'>
                                <h2 className='font-bold'>Title: {formJson.title}</h2>
                                <p>Created By: {form.createdBy}</p>
                                <p>Created At: {form.createdAt}</p>
                                <div className="flex justify-between mt-4">
                                    <button
                                        className="bg-yellow-500 hover:bg-yellow-700 text-white font-bold py-1 px-3 rounded"
                                        onClick={() => handleEdit(form.id)}
                                    >
                                        Edit
                                    </button>
                                    <button
                                        className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-3 rounded"
                                        onClick={() => handleDelete(form.id)}
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default AllForms;