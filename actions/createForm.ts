'use server'
import { prisma } from '@/server/db';
import moment from 'moment';

export const saveData = async (jsonFormContent: string, createdByUser: string) => {
  try {
    // Save data to the database
    const savedForm = await prisma.jsonForms.create({
      data: {
        jsonform: jsonFormContent,
        createdBy: createdByUser,
        createdAt: moment().format("DD,MM,yyyy"),  // Save current timestamp
      }
    });

    console.log('Data saved successfully:', savedForm);
    return savedForm;
  } catch (error) {
    console.error('Error saving data:', error);
    throw new Error('Data saving failed');
  } finally {
    // Close the Prisma Client connection to avoid open connections
    await prisma.$disconnect();
  }
};
