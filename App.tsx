
import React, { useState, useEffect, useCallback } from 'react';
import { EmailTrackerForm } from './components/EmailTrackerForm';
import { TrackedEmailList } from './components/TrackedEmailList';
import type { TrackedEmail, NewTrackedEmail } from './types';
import { getTrackedEmails, addTrackedEmail, updateEmailStatus } from './services/trackingService';

const App: React.FC = () => {
  const [emails, setEmails] = useState<TrackedEmail[]>([]);

  useEffect(() => {
    setEmails(getTrackedEmails());
  }, []);

  const handleAddEmail = (emailData: NewTrackedEmail) => {
    const newEmail = addTrackedEmail(emailData);
    setEmails(prevEmails => [newEmail, ...prevEmails]);
  };

  const handleSimulateOpen = useCallback((id: string) => {
    const updatedEmail = updateEmailStatus(id);
    if (updatedEmail) {
      setEmails(prevEmails => 
        prevEmails.map(email => email.id === id ? updatedEmail : email)
      );
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans">
      <div className="container mx-auto p-4 md:p-8 max-w-4xl">
        <header className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
            Email Open Tracker
          </h1>
          <p className="text-gray-400">
            Generate a tracking pixel to see when your emails are opened.
          </p>
        </header>

        <main>
          <div className="bg-gray-800 rounded-lg shadow-xl p-6 mb-10 border border-gray-700">
            <h2 className="text-2xl font-semibold mb-4 text-white">Generate New Tracker</h2>
            <EmailTrackerForm onAddEmail={handleAddEmail} />
          </div>

          <div className="bg-gray-800 rounded-lg shadow-xl p-6 border border-gray-700">
             <h2 className="text-2xl font-semibold mb-4 text-white">Tracked Emails</h2>
            <TrackedEmailList emails={emails} onSimulateOpen={handleSimulateOpen} />
          </div>
        </main>
        
        <footer className="text-center mt-12 text-gray-500 text-sm">
          <p>Note: This is a frontend demonstration. Tracking is simulated and data is stored in your browser's local storage.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
