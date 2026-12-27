export function validateContact(form) {
  const errors = {};

  const name = form.name.trim();
  const email = form.email.trim();
  const message = form.message.trim();

  if (name.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters)';
  }

  if (email === '') {
    errors.email = 'Please enter your email address';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address';
  }

  if (message.length < 10) {
    errors.message = 'Message should be at least 10 characters';
  } else if (message.length > 1000) {
    errors.message = 'Message should be under 1000 characters';
  }

  return errors;
}