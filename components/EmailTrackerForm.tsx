
import React, { useState } from 'react';
import type { NewTrackedEmail } from '../types';

interface EmailTrackerFormProps {
  onAddEmail: (email: NewTrackedEmail) => void;
}

export const EmailTrackerForm: React.FC<EmailTrackerFormProps> = ({ onAddEmail }) => {
  const [recipient, setRecipient] = useState('');
  const [subject, setSubject] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recipient || !subject) {
      alert('Please fill in both fields.');
      return;
    }
    onAddEmail({ recipient, subject });
    setRecipient('');
    setSubject('');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="recipient" className="block text-sm font-medium text-gray-300 mb-1">
          Recipient Email
        </label>
        <input
          type="email"
          id="recipient"
          value={recipient}
          onChange={(e) => setRecipient(e.target.value)}
          placeholder="e.g., user@example.com"
          className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white placeholder-gray-400 focus:ring-brand-blue focus:border-brand-blue"
          required
        />
      </div>
      <div>
        <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-1">
          Email Subject
        </label>
        <input
          type="text"
          id="subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="e.g., Project Update Q3"
          className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white placeholder-gray-400 focus:ring-brand-blue focus:border-brand-blue"
          required
        />
      </div>
      <div className="pt-2">
        <button
          type="submit"
          className="w-full bg-brand-blue hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-md transition duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-brand-blue"
        >
          Create Tracker
        </button>
      </div>
    </form>
  );
};
