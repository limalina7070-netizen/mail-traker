
import React from 'react';
import { TrackedEmailItem } from './TrackedEmailItem';
import type { TrackedEmail } from '../types';

interface TrackedEmailListProps {
  emails: TrackedEmail[];
  onSimulateOpen: (id: string) => void;
}

export const TrackedEmailList: React.FC<TrackedEmailListProps> = ({ emails, onSimulateOpen }) => {
  if (emails.length === 0) {
    return (
      <div className="text-center py-10 px-4">
        <p className="text-gray-400">You haven't created any trackers yet.</p>
        <p className="text-gray-500 text-sm mt-2">Use the form above to get started.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {emails.map((email) => (
        <TrackedEmailItem key={email.id} email={email} onSimulateOpen={onSimulateOpen} />
      ))}
    </div>
  );
};
