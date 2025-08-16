// import { useState } from "react"

// // This is a functional component that will render our form
// const SimpleForm = ({}: SimpleFormProps) => {


//     const [ FormData, setFormData ] = useState<FormData> ({
//         firstName: '',
//         lastName: '',
//         email: '',
//         password: '',
//         confirmPassword: '',
//         acceptTerm: false,
//     })



//     //this function will handle changes for all input fields . 
//     //It uses the name attribute to determine which field to update. 


//     //event means function recieves event object when something happens . event contains information what happened ,which input triggerd it and its correct value . 

//     //React.ChangeEvent<HTMLInputElement> tells TypeScript:
// //"This event comes from an <input> element, so expect properties like target.value and target.checked."
//    const handleInputElement = (event.React.ChangeEvent<HTMLInputElement>) => {

//     // target means “the HTML element that triggered the event.”
//     const {name,value,type,checked} =event.target;
   

//    const updatedValue = type === 'checkBox'? checked : value;

//    setFormData({
//     ...FormData, // keep old fields
//     [name]: updatedValue, //update just the change field  
//    })
  

//    const handleSubmission = (event:React.FormEvent) => {
//     event.preventDefault();
//    }

//    if(FormData.password !== FormData.confirmPassword) {
//     alert("password dont match");
//     return;
//    }

//    // Check if terms are accepted
//     if (!FormData.acceptTerms) {
//       alert("You must accept the terms and conditions");
//       return;
//     }

//         console.log('Form submitted:', FormData);
//     alert('Form submitted successfully!');


// }

// }




// src/components/forms/SimpleForm.tsx

import { useState } from 'react';
import { type FormData, type SimpleFormProps } from '../types/form-types';

// This is a functional component that will render our form
// We're using TypeScript to define the props (even though they're empty now)
const SimpleForm = ({}: SimpleFormProps) => {
  // Initialize our form state with default values
  // useState is a React hook that lets us manage state in functional components
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    acceptTerms: false,
  });

  // This function will handle changes for all input fields
  // It uses the name attribute to determine which field to update
  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = event.target;
    
    // For checkbox inputs, we use the 'checked' property instead of 'value'
    const updatedValue = type === 'checkbox' ? checked : value;
    
    // Update the form data state
    // We spread the existing formData and only update the changed field
    setFormData({
      ...formData,
      [name]: updatedValue,
    });
  };

  // This function will handle form submission
  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault(); // Prevent the default form submission behavior
    
    // Basic validation - check if passwords match
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords don't match!");
      return;
    }
    
    // Check if terms are accepted
    if (!formData.acceptTerms) {
      alert("You must accept the terms and conditions");
      return;
    }
    
    // In a real app, we would send this data to an API
    console.log('Form submitted:', formData);
    alert('Form submitted successfully!');
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-center">Registration Form</h2>
      
      {/* The form element with onSubmit handler */}
      <form onSubmit={handleSubmit} className="space-y-4">
        
        {/* First Name Input */}
        <div>
          <label htmlFor="firstName" className="block text-sm font-medium text-gray-700">
            First Name
          </label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            value={formData.firstName}
            onChange={handleInputChange}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            required
          />
        </div>
        
        {/* Last Name Input */}
        <div>
          <label htmlFor="lastName" className="block text-sm font-medium text-gray-700">
            Last Name
          </label>
          <input
            type="text"
            id="lastName"
            name="lastName"
            value={formData.lastName}
            onChange={handleInputChange}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            required
          />
        </div>
        
        {/* Email Input */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            required
          />
        </div>
        
        {/* Password Input */}
        <div>
          <label htmlFor="password" className="block text-sm font-medium text-gray-700">
            Password
          </label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleInputChange}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            required
            minLength={8}
          />
        </div>
        
        {/* Confirm Password Input */}
        <div>
          <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">
            Confirm Password
          </label>
          <input
            type="password"
            id="confirmPassword"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleInputChange}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            required
            minLength={8}
          />
        </div>
        
        {/* Terms and Conditions Checkbox */}
        <div className="flex items-center">
          <input
            type="checkbox"
            id="acceptTerms"
            name="acceptTerms"
            checked={formData.acceptTerms}
            onChange={handleInputChange}
            className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
            required
          />
          <label htmlFor="acceptTerms" className="ml-2 block text-sm text-gray-700">
            I accept the terms and conditions
          </label>
        </div>
        
        {/* Submit Button */}
        <div>
          <button
            type="submit"
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Register
          </button>
        </div>
      </form>
    </div>
  );
};

export default SimpleForm;