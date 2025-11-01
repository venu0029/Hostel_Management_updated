import mongoose from 'mongoose';
import Student from '../models/student.js';

const generateStudents = () => {
  const students = [];
  
  // Generate 30 students with sequential data
  for (let i = 1; i <= 30; i++) {
    const student = {
      name: `Student ${i}`,
      address: `Address ${i}, Street ${i}`,
      branch: 'ECE',
      city: 'Hyderabad',
      contact: `97000000${String(i).padStart(2, '0')}`,
      fatherContact: `98000000${String(i).padStart(2, '0')}`,
      image: `https://randomuser.me/api/portraits/men/${i}.jpg`,
      roomNo: Math.ceil(i/2).toString(), // 2 students per room
      blockNo: 'A',
      status: 'Hostel'
    };
    students.push(student);
  }
  return students;
};

// MongoDB insertion function
export const insertStudents = async () => {
  try {
    console.log('Deleting existing students...');
    await Student.deleteMany({});
    
    console.log('Generating new students...');
    const students = generateStudents();
    
    console.log('Inserting new students...');
    const result = await Student.insertMany(students);
    console.log(`Successfully inserted ${result.length} students`);
    return result;
  } catch (error) {
    console.error('Error in insertStudents:', error);
    throw error;
  }
};

export { generateStudents };