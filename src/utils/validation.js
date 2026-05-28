export function validateContactForm(values) {
  const errors = {};

  if (!values.name.trim()) errors.name = 'Name is required.';
  if (!values.email.trim()) {
    errors.email = 'Email is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'Enter a valid email address.';
  }
  if (!values.message.trim()) errors.message = 'Message is required.';
  if (values.message.trim().length > 0 && values.message.trim().length < 12) {
    errors.message = 'Message should be at least 12 characters.';
  }

  return errors;
}
