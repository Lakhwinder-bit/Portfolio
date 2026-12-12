import { useState } from 'react';
import { PROFILE } from '../../../shared/constants/profile.js';

export default function useContactForm() {
  const [sent, setSent] = useState(false);
  const handleSubmit = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent('Portfolio inquiry from ' + form.get('name'));
    const body = encodeURIComponent('From: ' + form.get('name') + ' (' + form.get('email') + ')\n\n' + form.get('message'));
    window.location.href = 'mailto:' + PROFILE.email + '?subject=' + subject + '&body=' + body;
    setSent(true);
  };
  return { sent, handleSubmit };
}
