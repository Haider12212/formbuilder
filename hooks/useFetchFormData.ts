// hooks/useFetchFormData.ts
import { useEffect, useState, useMemo } from 'react';
import { getForm } from '@/actions/getForm';
import { useUser } from '@clerk/nextjs';

interface FormData {
  id: number;
  jsonform: string;
  createdBy: string;
  createdAt: string;
}

const useFetchFormData = (id: number | null) => {
  const { user, isLoaded, isSignedIn } = useUser();
  const [formData, setFormData] = useState<FormData | null>(null);
  const [loading, setLoading] = useState(true);
  const [unauthorized, setUnauthorized] = useState(false);

  const fetchFormData = useMemo(() => {
    return async () => {
      if (!id) {
        setLoading(false);
        return;
      }

      setLoading(true); // Start loading
      try {
        const form = await getForm(id);
        if (!isLoaded) return;

        if (!isSignedIn) {
          setUnauthorized(true);
          return;
        }

        if (form) {
          if (form.createdBy !== user?.primaryEmailAddress?.emailAddress) {
            setUnauthorized(true);
          } else {
            setFormData(form);
          }
        } else {
          setFormData(null); // Set formData to null if no form is found
        }
      } catch (error) {
        console.error('Error fetching form:', error);
      } finally {
        setLoading(false);
      }
    };
  }, [id, user, isLoaded, isSignedIn]);

  useEffect(() => {
    fetchFormData(); // Call the memoized fetch function
  }, [fetchFormData]); // Add fetchFormData as a dependency

  return { formData, loading, unauthorized };
};

export default useFetchFormData;
