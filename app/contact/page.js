'use client';

import { useState } from 'react';

export default function ContactPage() {
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();

    if (!name || !email || message.length < 10) {
      setError('Please fill in your name, email, and a message of at least 10 characters.');
      setStatus('idle');
      return;
    }
    setError('');
    setStatus('sent');
    event.currentTarget.reset();
  };

  return (
    <div className="mx-auto max-w-2xl px-6 py-12">
      <h1 className="text-3xl font-bold text-brand-dark">Contact us</h1>
      <p className="mt-2 text-sm text-slate-600">Questions about an order or a product? Send us a message.</p>

      <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5 rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200/70">
        <div>
          <label htmlFor="contact-name" className="text-sm font-medium text-slate-700">Name</label>
          <input id="contact-name" name="name" className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2.5 text-sm focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30" />
        </div>
        <div>
          <label htmlFor="contact-email" className="text-sm font-medium text-slate-700">Email</label>
          <input id="contact-email" name="email" type="email" className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2.5 text-sm focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30" />
        </div>
        <div>
          <label htmlFor="contact-message" className="text-sm font-medium text-slate-700">Message</label>
          <textarea id="contact-message" name="message" rows={5} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2.5 text-sm focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30" />
        </div>

        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
        {status === 'sent' && <p role="status" className="text-sm text-green-700">Thanks, we have received your message.</p>}

        <button type="submit" className="rounded-md bg-brand px-6 py-2.5 text-sm font-medium text-white transition hover:bg-brand-dark">
          Send message
        </button>
      </form>
    </div>
  );
}
