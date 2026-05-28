import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { validateContactForm } from '../utils/validation.js';

const initialValues = {
  name: '',
  email: '',
  subject: '',
  message: ''
};

export default function useContactForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validateContactForm(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus('configured');
      return;
    }

    try {
      setStatus('sending');
      await emailjs.send(serviceId, templateId, values, { publicKey });
      setStatus('success');
      setValues(initialValues);
    } catch {
      setStatus('error');
    }
  };

  return { values, errors, status, handleChange, handleSubmit };
}
