'use client';
import { useState, useRef } from 'react';
import { Input } from '@/components/ui/input/input';
import './contact-us.css';
import toast from 'react-hot-toast';
import { ENV } from '@/config/env';

export function ContactUsForm() {
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState([]);
  const formRef = useRef(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors([]);

    try {
      const formData = new FormData(formRef.current);
      formData.append('access_key', ENV.WEB3FORMS_ACCESS_KEY);
      formData.append('from_name', 'Marque Exports');

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        formRef.current?.reset();
        toast.success('Message sent successfully!');
      } else {
        setErrors([data.message || 'Failed to send message']);
      }
    } catch (error) {
      setErrors(['Failed to send message, please try again later.']);
      // console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className='contact' ref={formRef}>
      <Input label='Name' name='name' required />
      <Input label='Email' name='email' type='email' required />
      <Input label='Message' name='message' type='text' required />
      <Input label='Phone Number' name='phone' type='tel' required />
      <Input label='Requirement' name='requirement' type='text' required />
      <Button loading={loading} />

      {errors.length > 0 && (
        <ul className='form-errors'>
          {errors.map((err, idx) => (
            <li key={idx}>{err}</li>
          ))}
        </ul>
      )}
    </form>
  );
}

function Button({ loading }) {
  const text = loading ? 'Sending...' : 'Send Message';

  return (
    <button type='submit' disabled={loading}>
      <span className='shadow'></span>
      <span className='edge'></span>
      <div className='front'>
        <span>{text}</span>
      </div>
    </button>
  );
}
