'use client';
import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { getForm } from '@/actions/getForm';
import { ArrowLeft } from 'lucide-react';
import { useUser } from '@clerk/nextjs';
import Formfields from './Formfields';
import { updateForm } from '@/actions/updateForm';
import { toast } from "sonner"

interface Field {
  label: string;
  type: string;
  name: string;
  placeholder: string;
  options?: string[];
}
const Formui = () => {
  const router = useRouter();
  const params = useParams();
  const formId = params.formId;
  const { user, isLoaded, isSignedIn } = useUser(); // Use Clerk's `isLoaded` and `isSignedIn`

  const [formData, setFormData] = useState<{
    id: number;
    jsonform: string;
    createdBy: string;
    createdAt: string;
  } | null>(null);

  const [loading, setLoading] = useState(true);
  const [unauthorized, setUnauthorized] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [updateTrigger, setUpdateTrigger] = useState<number>(0); // Initialize updateTrigger

  const onFieldUpdate = (value: Field, index: number) => {
    setFormData(prevFormData => {
      if (prevFormData) {
        const parsedJsonForm = JSON.parse(prevFormData.jsonform);
        parsedJsonForm.fields[index] = { ...parsedJsonForm.fields[index], label: value.label, placeholder: value.placeholder };
  
        // Deep copy to ensure React triggers a re-render
        const updatedFormData = {
          ...prevFormData,
          jsonform: JSON.stringify(parsedJsonForm)
        };
  
        setUpdateTrigger(Date.now());
        toast('Field Updated Successfully') // Update updateTrigger with a new timestamp
        return updatedFormData;
      }
      return prevFormData;
    });
  };
  const handleReorderFields = (updatedFields: Field[]) => {
    setFormData((prevFormData) => {
      if (prevFormData) {
        const parsedJsonForm = JSON.parse(prevFormData.jsonform);
        parsedJsonForm.fields = updatedFields; // Update the field order
  
        // Create the updated form data with the reordered fields
        const updatedFormData = {
          ...prevFormData,
          jsonform: JSON.stringify(parsedJsonForm),
        };
  
        // Set the updated form data
        setUpdateTrigger(Date.now()); // Update updateTrigger with a new timestamp
        return updatedFormData;
      }
      return prevFormData;
    });
  };
  const deleteField = (index: number) => {
    setFormData(prevFormData => {
      if (prevFormData) {
        const parsedJsonForm = JSON.parse(prevFormData.jsonform);
        parsedJsonForm.fields.splice(index, 1);
  
        // Deep copy to ensure React triggers a re-render
        const updatedFormData = {
          ...prevFormData,
          jsonform: JSON.stringify(parsedJsonForm)
        };
  
        setUpdateTrigger(Date.now());
        toast("Field Deleted Successfully") // Update updateTrigger with a new timestamp
        return updatedFormData;
      }
      return prevFormData;
    });
  }

  useEffect(() => {
    if (!isLoaded) return; // Wait until the user data is loaded

    const fetchData = async () => {
      try {
        const form = await getForm(Number(formId));

        if (!form) {
          setError('No form found');
        } else if (form.createdBy !== user?.primaryEmailAddress?.emailAddress) {
          console.log('User email:', user?.primaryEmailAddress?.emailAddress);
          console.log('Form createdBy:', form.createdBy);

          setUnauthorized(true);
        } else {
          setFormData(form);
        }
      } catch (err) {
        setError('Error fetching form data.');
        console.error('Error fetching form:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [isLoaded, formId, user]);

  // Add this useEffect for updating the UI when updateTrigger changes
  useEffect(() => {
    if (updateTrigger) {
      updateForm(Number(formId), formData?.jsonform || '');
      // Additional logic if needed when form is updated
    }
  }, [updateTrigger]); // Depend on updateTrigger to update UI components

  // Loading state until the user is fully loaded
  if (!isLoaded || loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-blue-500"></div>
        <p className="ml-4 text-xl">Loading form data...</p>
      </div>
    );
  }

  // Handle if user is not signed in
  if (!isSignedIn) {
    return (
      <div className="text-center text-red-600 mt-10">
        You must be signed in to view this form.
      </div>
    );
  }

  // Authorization Error
  if (unauthorized) {
    return (
      <div className="text-center text-red-600 mt-10">
        You do not have permission to access this form.
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="text-center text-red-600 mt-10">
        {error}
      </div>
    );
  }

  // Form Data Rendering
  if (!formData) {
    return (
      <div className="text-center mt-10">
        No form found for ID: {formId}
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white shadow-md rounded-lg mt-10">
      <div className='p-10'>
        <h2 className='flex gap-2 items-center my-5 cursor-pointer hover:font-bold' onClick={() => router.back()}>
          <ArrowLeft /> Back
        </h2>

        <div className='grid grid-cols-1 md:grid-cols-3'>
          <div className='p-4 rounded-lg shadow-md gap-5'>Controller</div>
          <div className='md:col-span-2 border rounder-lg p-4 flex items-center justify-center'><Formfields jsonform={formData.jsonform} onfieldUpdate={onFieldUpdate} deleteField={deleteField} onReorderFields={handleReorderFields} /></div>
        </div>
      </div>
    </div>
  );
};

export default Formui;
