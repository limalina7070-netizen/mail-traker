
import React, { useState } from 'react';
import type { TrackedEmail } from '../types';
import { ClipboardIcon } from './icons/ClipboardIcon';
import { CheckIcon } from './icons/CheckIcon';

interface TrackedEmailItemProps {
  email: TrackedEmail;
  onSimulateOpen: (id: string) => void;
}

export const TrackedEmailItem: React.FC<TrackedEmailItemProps> = ({ email, onSimulateOpen }) => {
  const [copied, setCopied] = useState(false);

  const getPixelHtml = () => `<img src="${email.pixelUrl}" width="1" height="1" alt="" style="display:none;" />`;

  const handleCopy = () => {
    navigator.clipboard.writeText(getPixelHtml()).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };
  
  return (
    <div className="bg-gray-700/50 p-4 rounded-lg border border-gray-600 transition-shadow hover:shadow-lg hover:border-gray-500">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div className="flex-1 mb-4 sm:mb-0">
          <p className="font-semibold text-white break-all">{email.subject}</p>
          <p className="text-sm text-gray-400 break-all">{email.recipient}</p>
          <p className="text-xs text-gray-500 mt-1">Created: {formatDate(email.createdAt)}</p>
        </div>
        <div className="flex items-center space-x-4">
          {email.isOpened ? (
            <div className="text-center">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-900 text-green-300">
                  <svg className="w-3 h-3 mr-1.5" fill="currentColor" viewBox="0 0 8 8"><circle cx="4" cy="4" r="3" /></svg>
                  Opened
                </span>
                 <p className="text-xs text-gray-400 mt-1">{email.openedAt ? formatDate(email.openedAt) : ''}</p>
            </div>
          ) : (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-600 text-gray-300">
               <svg className="w-3 h-3 mr-1.5" fill="currentColor" viewBox="0 0 8 8"><circle cx="4" cy="4" r="3" /></svg>
              Not Opened
            </span>
          )}
        </div>
      </div>
      <div className="mt-4 pt-4 border-t border-gray-600">
         <p className="text-sm font-medium text-gray-300 mb-2">Tracking Pixel HTML:</p>
         <div className="bg-gray-900 p-3 rounded-md flex items-center justify-between">
            <code className="text-sm text-yellow-300 overflow-x-auto whitespace-nowrap scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-gray-800 pr-4">
                {getPixelHtml()}
            </code>
            <button
                onClick={handleCopy}
                className="flex-shrink-0 p-2 rounded-md bg-gray-600 hover:bg-gray-500 transition-colors"
                title="Copy to Clipboard"
            >
                {copied ? <CheckIcon className="w-5 h-5 text-green-400" /> : <ClipboardIcon className="w-5 h-5 text-gray-300" />}
            </button>
         </div>
         {!email.isOpened && (
             <div className="mt-4 text-right">
                <button
                    onClick={() => onSimulateOpen(email.id)}
                    className="text-xs bg-purple-800 hover:bg-purple-700 text-white font-bold py-1 px-3 rounded-md transition duration-300 ease-in-out"
                >
                    Simulate Open Event
                </button>
            </div>
         )}
      </div>
    </div>
  );
};
