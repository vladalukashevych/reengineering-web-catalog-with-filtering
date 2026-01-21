import React from 'react';
import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ContactService from '../../services/ContactService';

const ContactForm = () => {
  const { register, handleSubmit } = useForm();
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();

  const onSubmit = async (data) => {
      try {
          if (!data.name || !data.email) {
              setErrorMessage('Please fill in all required fields.');
              return;
          }

          const result = await ContactService.submitForm(data);
          console.log('Server Response:', result.message);
              setErrorMessage('Form data submitted successfully!');
          navigate('/');

      } catch (error) {
          console.error(error.message);
          setErrorMessage(error.message);
      }
  };

  return (
      <form className='contact-form' onSubmit={handleSubmit(onSubmit)}>
          <h2>Leave your contacts and we'll be sure to get back to you!</h2>
          <label>
              Your Name:
              <input type="text" {...register('name')} required/>
          </label>
          <br/>
          <label>
              Your Email:
              <input type="email" {...register('email')} required/>
          </label>
          <br/>
          <button type="submit" className='btn-main'>Submit</button>
          {errorMessage && <p>{errorMessage}</p>}
      </form>
  );
};

export default ContactForm;